const NAMESPACE = "urn:x-cast:com.example.kidslearningapp.stage";

const nodes = {
  category: document.getElementById("category"),
  prompt: document.getElementById("prompt"),
  voice: document.getElementById("voice"),
  choices: document.getElementById("choices"),
  status: document.getElementById("status"),
};

function renderChoices(choiceTitles) {
  nodes.choices.replaceChildren();

  for (const title of choiceTitles) {
    const chip = document.createElement("div");
    chip.className = "choice";
    chip.textContent = title;
    nodes.choices.appendChild(chip);
  }
}

function renderStage(payload) {
  nodes.category.textContent = payload.categoryLabel || "Kids Learning";
  nodes.prompt.textContent = payload.prompt || "Waiting for stage data";
  nodes.voice.textContent = payload.voiceText || "";
  nodes.status.textContent = "Stage updated from phone.";
  renderChoices(Array.isArray(payload.choiceTitles) ? payload.choiceTitles : []);
}

function renderError(message) {
  nodes.status.textContent = message;
}

function parsePayload(data) {
  if (typeof data === "string") {
    return JSON.parse(data);
  }
  return data;
}

const context = cast.framework.CastReceiverContext.getInstance();

context.addCustomMessageListener(NAMESPACE, (event) => {
  try {
    const payload = parsePayload(event.data);
    renderStage(payload);
  } catch (error) {
    renderError(`Failed to decode stage payload: ${error.message}`);
  }
});

const options = new cast.framework.CastReceiverOptions();
options.disableIdleTimeout = true;
options.customNamespaces = {
  [NAMESPACE]: cast.framework.system.MessageType.STRING,
};

context.start(options);
