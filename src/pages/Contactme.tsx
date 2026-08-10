import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { Mail, MapPin, Clock, Send } from "lucide-react";
import { ImGithub, ImLinkedin2 } from "react-icons/im";
import { IoLogoInstagram } from "react-icons/io5";
import TextInput from "../Ui/InputFields/TextInputProps";
import TextArea from "../Ui/InputFields/TextAreaProps";
import { saveContactme } from "../apis/Contactme/Contactme";
import SuccessPopup from "../components/Popups/SuccessPopup";
import { Badge, GradientText, MagneticButton } from "../Ui";
import useSpotlight from "../Ui/useSpotlight";

type ContactFormData = {
    name: string;
    email: string;
    message: string;
};

const contactChannels = [
    {
        icon: Mail,
        label: "Email",
        value: "hemantmedhsia@gmail.com",
        href: "mailto:hemantmedhsia@gmail.com",
    },
    {
        icon: MapPin,
        label: "Based in",
        value: "Bhopal, India · Remote-friendly",
    },
    {
        icon: Clock,
        label: "Response time",
        value: "Usually within 24 hours",
    },
];

const socials = [
    { icon: ImGithub, href: "https://github.com/hemantmedhsia", label: "GitHub" },
    { icon: ImLinkedin2, href: "https://www.linkedin.com/in/hemantmedhsia/", label: "LinkedIn" },
    { icon: IoLogoInstagram, href: "https://www.instagram.com/hemant_____g/", label: "Instagram" },
];

const Contactme: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const leftSpot = useSpotlight<HTMLDivElement>();
    const rightSpot = useSpotlight<HTMLDivElement>();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>();

    const onSubmit = async (data: ContactFormData) => {
        setIsLoading(true);
        try {
            await saveContactme(data);
            reset();
            setIsSuccess(true);
        } catch (err) {
            console.error("Submission error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="relative overflow-hidden px-4 pb-28 sm:px-8 md:px-16 lg:px-24">
            <div className="mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                {/* Left — the invitation / story panel */}
                <motion.div
                    onMouseMove={leftSpot}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="gradient-border spotlight relative overflow-hidden rounded-3xl"
                >
                    <div className="glass flex h-full flex-col rounded-3xl p-8 md:p-10">
                        <Badge pulse className="mb-6">
                            Available for new projects
                        </Badge>

                        <h3 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                            Let&apos;s build something{" "}
                            <GradientText variant="animated">worth remembering</GradientText>.
                        </h3>

                        <p className="mt-4 text-base leading-relaxed text-gray-400">
                            Got a product idea, a gnarly bug, or a role you think I&apos;d be
                            great for? Drop a line — I read every message and reply fast. No
                            bots, just me. ✨
                        </p>

                        {/* contact channels */}
                        <div className="mt-8 space-y-3">
                            {contactChannels.map(({ icon: Icon, label, value, href }) => {
                                const inner = (
                                    <>
                                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-violet-300 ring-1 ring-white/10">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block text-[11px] uppercase tracking-widest text-gray-500">
                                                {label}
                                            </span>
                                            <span className="block truncate text-sm text-gray-200">
                                                {value}
                                            </span>
                                        </span>
                                    </>
                                );
                                return href ? (
                                    <a
                                        key={label}
                                        href={href}
                                        className="chip-sheen group flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:text-white"
                                    >
                                        {inner}
                                    </a>
                                ) : (
                                    <div
                                        key={label}
                                        className="chip-sheen flex items-center gap-3 rounded-2xl px-4 py-3"
                                    >
                                        {inner}
                                    </div>
                                );
                            })}
                        </div>

                        {/* socials */}
                        <div className="mt-auto pt-8">
                            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gray-500">
                                Or find me here
                            </p>
                            <div className="flex gap-3">
                                {socials.map(({ icon: Icon, href, label }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-white"
                                    >
                                        <Icon size={18} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right — the form */}
                <motion.div
                    onMouseMove={rightSpot}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="gradient-border spotlight relative overflow-hidden rounded-3xl"
                >
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="glass flex h-full flex-col rounded-3xl p-6 md:p-9"
                    >
                        <h4 className="mb-8 text-lg font-semibold text-gray-200">
                            Send a message
                        </h4>

                        <div className="-m-2 flex flex-wrap">
                            <div className="w-full p-2 md:w-1/2">
                                <TextInput<ContactFormData>
                                    id="name"
                                    name="name"
                                    label="Name"
                                    placeholder="Name"
                                    register={register}
                                    required
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-400">Name is required</p>
                                )}
                            </div>

                            <div className="w-full p-2 md:w-1/2">
                                <TextInput<ContactFormData>
                                    id="email"
                                    name="email"
                                    type="email"
                                    label="Email"
                                    placeholder="Email"
                                    register={register}
                                    required
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-400">Email is required</p>
                                )}
                            </div>

                            <div className="mt-4 w-full p-2">
                                <TextArea<ContactFormData>
                                    id="message"
                                    name="message"
                                    label="Message"
                                    placeholder="Message"
                                    register={register}
                                    validation={{
                                        required: "Message is required",
                                        minLength: {
                                            value: 20,
                                            message: "Minimum 20 characters required",
                                        },
                                    }}
                                    required
                                />
                                {errors.message && (
                                    <p className="mt-1 text-sm text-red-400">
                                        {errors.message.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col gap-4 p-2 sm:flex-row sm:items-center">
                            <MagneticButton className="shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 via-violet-500 to-pink-500 px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-violet-500/25">
                                Send message
                                <Send className="h-4 w-4" />
                            </MagneticButton>
                            <button
                                type="button"
                                onClick={() => reset()}
                                className="rounded-full border border-white/15 px-7 py-3 text-sm font-semibold tracking-wide text-gray-300 transition-colors hover:text-white"
                            >
                                Reset
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>

            {isLoading && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
                    <span className="h-14 w-14 animate-spin rounded-full border-4 border-white/20 border-t-teal-300" />
                    <div className="mt-4 animated-gradient-text text-xl">Sending…</div>
                </div>
            )}
            <SuccessPopup isOpen={isSuccess} onClose={() => setIsSuccess(false)} />
        </section>
    );
};

export default Contactme;
