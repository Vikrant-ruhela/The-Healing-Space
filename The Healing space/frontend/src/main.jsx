import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { render as renderSite } from "./site.js";

const attributeNames = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  maxlength: "maxLength",
  minlength: "minLength",
  autocomplete: "autoComplete",
  readonly: "readOnly",
  autofocus: "autoFocus",
  crossorigin: "crossOrigin"
};
const booleanAttributes = new Set(["checked", "disabled", "hidden", "multiple", "open", "required", "selected"]);
const voidElements = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

function parseStyle(value) {
  return Object.fromEntries(value.split(";").map((declaration) => {
    const separator = declaration.indexOf(":");
    if (separator < 0) return null;
    const rawName = declaration.slice(0, separator).trim();
    const name = rawName.startsWith("--")
      ? rawName
      : rawName.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    return [name, declaration.slice(separator + 1).trim()];
  }).filter(Boolean));
}

function toReactNode(node, key) {
  if (node.nodeType === Node.TEXT_NODE) return node.nodeValue;
  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const tagName = node.tagName.toLowerCase();
  const props = { key };
  for (const { name, value } of node.attributes) {
    if (name === "style") props.style = parseStyle(value);
    else if (booleanAttributes.has(name)) props[attributeNames[name] || name] = true;
    else props[attributeNames[name] || name] = value;
  }
  const children = voidElements.has(tagName)
    ? []
    : [...node.childNodes].map((child, index) => toReactNode(child, index));
  return React.createElement(tagName, props, ...children);
}

function toReactMarkup(markup) {
  // Turn the existing semantic page templates into elements managed by React.
  const template = document.createElement("template");
  template.innerHTML = markup;
  return [...template.content.childNodes].map((node, index) => toReactNode(node, index));
}

function App() {
  const [markup, setMarkup] = useState("");

  useEffect(() => {
    window.__setHealingMarkup = (nextMarkup, title) => {
      document.title = title;
      setMarkup(nextMarkup);
    };
    renderSite();

    return () => {
      delete window.__setHealingMarkup;
    };
  }, []);

  return <div id="app">{markup ? toReactMarkup(markup) : null}</div>;
}

createRoot(document.getElementById("root")).render(<App />);
