module.exports = async (params) => {
  const { app } = params;
  const configPath = "_Templates/jiraconfig.json";

  // Load config
  const file = app.vault.getAbstractFileByPath(configPath);
  if (!file) {
    new Notice("❌ Missing jiraconfig.json");
    return;
  }
  const cfg = JSON.parse(await app.vault.read(file));

  // Get active editor safely
  const leaf = app.workspace.activeLeaf;
  if (!leaf || !leaf.view || !leaf.view.editor) {
      new Notice("⚠️ No active editor.");
      return;
  }
  const editor = leaf.view.editor;


  // Get selected text (summary)
  const selectedText = editor.getSelection();
  const summary = selectedText;
  if (!summary) {
    new Notice("⚠️ Please select text to use as Jira summary.");
    return;
  }

    // Get current file for note URL
    const fileObj = leaf.view.file;
    // Build Obsidian URL to current note
    const vaultName = app.vault.getName();
    const filePath = leaf.view.file.path;
    const noteUrl = `obsidian://open?vault=${encodeURIComponent(vaultName)}&file=${encodeURIComponent(filePath)}`;

  // Get frontmatter
  const fileCache = app.metadataCache.getFileCache(fileObj);
  const frontmatter = fileCache?.frontmatter || {};

  // Epic name
  const epicName = frontmatter.project;

  // Build payload
  const payload = {
    projectKey: cfg.projectKey || "DS2",
    summary,
    description: summary, // worker will wrap with note link
    issueType: cfg.issueType || "Task",
    epicName,
    frontmatter,
    noteUrl
  };

  try {
    const res = await fetch(cfg.workerBaseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-worker-key": cfg.workerSecret
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(err);
    }

    const result = await res.json();
    const jiraRef = ` JIRA:-${result.key}`;
    editor.replaceSelection(selectedText + jiraRef);

    new Notice(`✅ Jira issue created: ${result.key}`);
  } catch (err) {
    console.error(err);
    new Notice(`❌ Jira error: ${err.message}`);
  }
};
