"import { motion } from \"framer-motion\";
import { SectionHeader } from \"./SectionHeader\";
import { TECH_STACK } from \"./data\";

export const TechStack = () => {
    return (
        <section
            id=\"stack\"
    data - testid=\"tech-stack-section\"
    className =\"relative py-24 md:py-32 border-t border-subtle\"
        >
        <div className=\"max-w-7xl mx-auto px-6 md:px-12\">
            < SectionHeader
    number =\"05\"
    label =\"Tech Stack\"
    title =\"Tools I reach for, daily.\"
    kicker =\"// languages · libraries · platforms\"
        />

        <div className=\"grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#262626] border border-subtle\">
    {
        TECH_STACK.map((cat, i) => (
            <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                    once: true, margin: \"-80px\" }}
              transition = {{ duration: 0.5, delay: i * 0.08 }
}
data - testid={ `stack-category-${cat.category.toLowerCase()}` }
className =\"bg-surface p-6 md:p-7 min-h-[200px]\"
    >
    <div className=\"font-mono text-[10px] uppercase tracking-widest text-tertiary flex items-center gap-2\">
        < span className =\"text-accent\">▸</span>
{ cat.category }
              </div >
    <ul className=\"mt-5 space-y-2.5\">
{
    cat.items.map((it) => (
        <li
            key={it}
            className=\"text-white text-sm font-mono hover:text-accent transition-colors cursor-default\"
    >
    { it }
                  </li >
                ))
}
              </ul >
            </motion.div >
          ))}
        </div >

    {/* Marquee strip */ }
    < div className =\"mt-16 overflow-hidden border-y border-subtle py-6\">
        < div className =\"marquee-track flex gap-12 whitespace-nowrap\">
{
    [...Array(2)].flatMap((_, k) =>
        [
            \"PYTHON\", \"NLP\", \"LLM FINE-TUNING\", \"FASTAPI\", \"STREAMLIT\",
            \"HUGGING FACE\", \"n8n\", \"POWER BI\", \"AWS\", \"PANDAS\", \"PYTORCH\",
            \"SQL\", \"WORKFLOW AUTOMATION\", \"DOCKER\", \"SCIKIT-LEARN\",
        ].map((t, i) => (
            <span
                key={`${k}-${i}`}
                className=\"font-mono text-xs md:text-sm tracking-[0.3em] text-tertiary\"
                >
                { t } < span className =\"text-accent ml-12\">✦</span>
                </span >
              ))
            )
}
          </div >
        </div >
      </div >
    </section >
  );
};
"