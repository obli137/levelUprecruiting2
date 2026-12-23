export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return items.map((item) => (
    <details key={item.question} className="border-t border-line last:border-b">
      <summary className="cursor-pointer list-none py-5 text-[17px] font-semibold">
        {item.question}
      </summary>
      <p className="mb-5 text-muted">{item.answer}</p>
    </details>
  ));
}
