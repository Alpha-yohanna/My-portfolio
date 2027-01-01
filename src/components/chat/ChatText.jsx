import { Link } from "react-router-dom";

const inline = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
const safeExternal = /^(https:\/\/|mailto:|tel:)/;
const internal = /^\/(?!\/)/;

// While an answer is still arriving its last link or bold text may be half
// written. Show the words without the marks until the rest is here.
const tidy = (line) => {
  const text = line.replace(/\[([^\]]*)(?:\](?:\([^)]*)?)?$/, "$1");
  return text.split("**").length % 2 ? text : text.replace(/\*\*(?!.*\*\*)/, "");
};

function renderInline(text, onNavigate) {
  const nodes = [];
  let last = 0;
  for (const match of text.matchAll(inline)) {
    const [whole, bold, label, href] = match;
    nodes.push(text.slice(last, match.index));
    last = match.index + whole.length;
    const key = match.index;
    if (bold) nodes.push(<strong key={key}>{renderInline(bold, onNavigate)}</strong>);
    else if (internal.test(href)) {
      nodes.push(<Link key={key} to={href} onClick={onNavigate} className="text-link">{label}</Link>);
    } else if (safeExternal.test(href)) {
      nodes.push(<a key={key} href={href} target="_blank" rel="noopener noreferrer" className="text-link">{label}</a>);
    } else nodes.push(label);
  }
  nodes.push(text.slice(last));
  return nodes;
}

// Shows the small set of formatting the assistant is told to use: paragraphs,
// lists, bold and links. Everything else stays as plain text.
function ChatText({ text, onNavigate }) {
  const blocks = [];
  for (const line of text.split("\n").map(tidy)) {
    const item = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)$/);
    const previous = blocks.at(-1);
    if (item) {
      if (previous?.items) previous.items.push(item[1]);
      else blocks.push({ items: [item[1]] });
    } else if (line.trim()) blocks.push({ line });
  }

  return (
    <div className="space-y-3">
      {blocks.map((block, index) =>
        block.items ? (
          <ul key={index} className="list-disc space-y-1.5 pl-5">
            {block.items.map((item, position) => (
              <li key={position}>{renderInline(item, onNavigate)}</li>
            ))}
          </ul>
        ) : (
          <p key={index}>{renderInline(block.line, onNavigate)}</p>
        ),
      )}
    </div>
  );
}

export default ChatText;
