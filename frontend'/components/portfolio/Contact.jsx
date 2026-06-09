"import { useState } from \"react\";
import { motion } from \"framer-motion\";
import { Mail, Phone, MapPin, Send, Loader2 } from \"lucide-react\";
import axios from \"axios\";
import { toast } from \"sonner\";
import { SectionHeader } from \"./SectionHeader\";
import { PROFILE } from \"./data\";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
    const [form, setForm] = useState({
        name: \"\", email: \"\", message: \"\" });
  const [loading, setLoading] = useState(false);

        const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

        const onSubmit = async (e) => {
            e.preventDefault();
            if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
                toast.error(\"Please fill in all fields.\");
      return;
            }
            setLoading(true);
            try {
                await axios.post(`${API}/contact`, form);
                toast.success(\"Message sent. I'll get back to you soon.\");
      setForm({
                    name: \"\", email: \"\", message: \"\" });
    } catch (err) {
                    const detail = err?.response?.data?.detail || \"Failed to send message.\";
                    toast.error(typeof detail === \"string\" ? detail : \"Failed to send message.\");
    } finally {
                    setLoading(false);
                }
            };

            return (
                <section
                    id=\"contact\"
            data - testid=\"contact-section\"
            className =\"relative py-24 md:py-32 border-t border-subtle\"
                >
                <div className=\"max-w-7xl mx-auto px-6 md:px-12\">
                    < SectionHeader
            number =\"06\"
            label =\"Contact\"
            title =\"Let's build something.\"
            kicker =\"// drop a line — I read every message\"
                />

                <div className=\"grid lg:grid-cols-12 gap-10\">
                    < motion.form
            onSubmit = { onSubmit }
            initial = {{ opacity: 0, y: 20 }
        }
            whileInView={{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
transition = {{ duration: 0.6 }}
data - testid=\"contact-form\"
className =\"lg:col-span-7 border border-subtle bg-surface p-6 md:p-8\"
    >
    <div className=\"space-y-5\">
        < div >
        <label className=\"font-mono text-[10px] uppercase tracking-widest text-tertiary block mb-2\">
Name
                </label >
    <input
        data-testid=\"contact-name-input\"
type =\"text\"
value = { form.name }
onChange = {
    onChange(\"name\")}
        placeholder =\"Your full name\"
        className =\"w-full bg-[#050505] border border-subtle px-4 py-3 text-white placeholder:text-tertiary font-body text-sm focus:outline-none focus:border-accent-c transition-colors\"
                />
              </div >

              <div>
                <label className=\"font-mono text-[10px] uppercase tracking-widest text-tertiary block mb-2\">
                  Email
                </label>
                <input
                  data-testid=\"contact-email-input\"
type =\"email\"
value = { form.email }
onChange = {
    onChange(\"email\")}
        placeholder =\"you@domain.com\"
        className =\"w-full bg-[#050505] border border-subtle px-4 py-3 text-white placeholder:text-tertiary font-body text-sm focus:outline-none focus:border-accent-c transition-colors\"
                />
              </div >

              <div>
                <label className=\"font-mono text-[10px] uppercase tracking-widest text-tertiary block mb-2\">
                  Message
                </label>
                <textarea
                  data-testid=\"contact-message-input\"
value = { form.message }
onChange = {
    onChange(\"message\")}
        placeholder =\"What are you building?\"
        rows = { 6}
                  className =\"w-full bg-[#050505] border border-subtle px-4 py-3 text-white placeholder:text-tertiary font-body text-sm focus:outline-none focus:border-accent-c transition-colors resize-none\"
                />
              </div >

    <button
        type=\"submit\"
disabled = { loading }
data - testid=\"contact-submit-btn\"
className =\"group inline-flex items-center gap-2 bg-white text-black font-medium px-6 py-3 hover:bg-neutral-200 disabled:opacity-60 disabled:cursor-not-allowed transition-colors\"
    >
{
    loading?(
                  <>
    <Loader2 className=\"w-4 h-4 animate-spin\" />
                    Sending...
                  </>
                ) : (
    <>
        Send Message
        <Send className=\"w-4 h-4 group-hover:translate-x-1 transition-transform\" />
    </>
)}
              </button >
            </div >
          </motion.form >

    <motion.aside
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className=\"lg:col-span-5 space-y-4\"
            >
            <a
                href={PROFILE.socials.email}
                data-testid=\"contact-info-email\"
className =\"block border border-subtle bg-surface p-5 hover:border-accent-c group transition-all\"
    >
    <div className=\"flex items-center gap-3 text-tertiary group-hover:text-accent transition-colors\">
        < Mail className =\"w-4 h-4\" />
            < span className =\"font-mono text-[10px] uppercase tracking-widest\">Email</span>
              </div >
    <div className=\"text-white mt-2 break-all\">{PROFILE.email}</div>
            </a >

    <a
        href={`tel:${PROFILE.phone.replace(/\s+/g, \"\")}`}
              data - testid=\"contact-info-phone\"
              className =\"block border border-subtle bg-surface p-5 hover:border-accent-c group transition-all\"
        >
        <div className=\"flex items-center gap-3 text-tertiary group-hover:text-accent transition-colors\">
        < Phone className =\"w-4 h-4\" />
        < span className =\"font-mono text-[10px] uppercase tracking-widest\">Phone</span>
              </div >
            <div className=\"text-white mt-2\">{PROFILE.phone}</div>
            </a >

            <div
                data-testid=\"contact-info-location\"
              className =\"border border-subtle bg-surface p-5\"
        >
        <div className=\"flex items-center gap-3 text-tertiary\">
        < MapPin className =\"w-4 h-4\" />
        < span className =\"font-mono text-[10px] uppercase tracking-widest\">Location</span>
              </div >
            <div className=\"text-white mt-2\">{PROFILE.location}</div>
            </div >

            <div className=\"border border-subtle bg-surface p-5\">
        < div className =\"font-mono text-[10px] uppercase tracking-widest text-tertiary\">
                Availability
              </div >
            <div className=\"text-white mt-2 flex items-center gap-2\">
        < span className =\"relative flex h-2 w-2\">
        < span className =\"animate-ping absolute inline-flex h-full w-full bg-accent-c opacity-75\"></span>
        < span className =\"relative inline-flex h-2 w-2 bg-accent-c\"></span>
                </span >
            Open to full - time roles
              </div >
            </div >
          </motion.aside >
        </div >
      </div >
    </section >
  );
};
"