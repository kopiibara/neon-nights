export function renderRichText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    const isBold = part.startsWith("**") && part.endsWith("**");

    if (!isBold) {
      return part;
    }

    return (
      <strong key={`${part}-${index}`} className="font-bold text-white">
        {part.slice(2, -2)}
      </strong>
    );
  });
}
