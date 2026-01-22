const baseStyles = `
  :host {
    display: inline-flex;
    align-items: center;
    
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: 0;
      padding: 0;
      outline: none;
      font-family: system-ui;
      cursor: pointer;
      transition: background-color 300ms ease-in;
      box-sizing: border-box;
      color: var(--tui-button-color, var(--t-color));
      background-color: var(--tui-button-background-color, var(--t-background));

      &:hover {
        background-color: var(--tui-button-background-color-hover, var(--t-background-hover));
      }

      &:active {
        background-color: var(--tui-button-background-color-active, var(--t-background-active));
      }

      &:disabled {
        opacity: 0.5;
        pointer-events: none;
      }

      &:focus-visible {
        outline: 2px solid #3333337A;
        outline-offset: -2px;
      }

      &[data-size="l"] {
        min-height: 56px;
        font-size: 15px;
        line-height: 20px;
        padding: 16px 20px;
        border-radius: 12px;
      }

      &[data-size="m"] {
        min-height: 44px;
        font-size: 15px;
        line-height: 20px;
        padding: 12px 16px;
        border-radius: 8px;
      }

      &[data-size="s"] {
        min-height: 32px;
        font-size: 13px;
        line-height: 16px;
        padding: 8px 10px;
        border-radius: 8px;
      }

      &[data-appearance="primary"] {
        --t-color: #333;
        --t-background: #FFDD2D;
        --t-background-hover: #FFCD33;
        --t-background-active: #FAB619;
      }


      &[data-appearance="secondary"] {
        --t-color: #126DF7;
        --t-background: #244A7F0F;
        --t-background-hover: #244A7F17;
        --t-background-active: #244A7F1C;
      }
    }
  }
`;

export class TuiButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
    this.forwardAttributes();
  }

  static get observedAttributes() {
    return ["data-size", "data-appearance", "disabled", "type"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.forwardAttributes();
    }
  }

  forwardAttributes() {
    const button = this.shadowRoot.querySelector("button");

    if (!button) return;

    const size = this.getAttribute("data-size") || "l";
    const appearance = this.getAttribute("data-appearance") || "primary";
    const disabled = this.hasAttribute("disabled") || false;
    const type = this.getAttribute("type") || "button";

    button.setAttribute("data-size", size);
    button.setAttribute("data-appearance", appearance);
    button.setAttribute("type", type);

    if (disabled) {
      button.setAttribute("disabled", disabled);
    } else {
      button.removeAttribute("disabled");
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>${baseStyles}</style>
      <button>
        <slot></slot>
      </button>
    `;
  }
}
