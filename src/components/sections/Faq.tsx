import { policies } from '@/data/policies';

/** "Before you come", as questions that open in place. Plain details elements: they work before any script runs. */
export function Faq() {
  return (
    <div className="rows">
      {policies.map((item) => (
        <details key={item.question} className="faq">
          <summary>{item.question}</summary>
          <p className="text-md">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
