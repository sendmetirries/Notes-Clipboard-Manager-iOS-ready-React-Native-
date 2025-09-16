const AIService = {
  async suggestTags(text) {
    if (!text) return [];
    const tags = [];
    if (/todo|task/i.test(text)) tags.push("tasks");
    if (/meeting|work/i.test(text)) tags.push("work");
    if (/idea|thought/i.test(text)) tags.push("ideas");
    if (/personal/i.test(text)) tags.push("personal");
    return Array.from(new Set(tags));
  },

  async summarize(text) {
    if (!text) return "";
    return text.split(".")[0].slice(0, 50) + "...";
  },

  async translate(text, targetLang = "en") {
    return `[${targetLang}] ${text}`;
  },

  async autocomplete(text) {
    if (!text) return [];
    return ["next", "important", "task"];
  }
};

export default AIService;