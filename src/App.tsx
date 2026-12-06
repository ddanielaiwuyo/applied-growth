import { useState, useEffect, useCallback } from "react";
import type { FormEvent } from "react";
import "./index.css";

const EMAIL = "applied-growth@gmail.com";
const FORMSPREE_URL = import.meta.env.VITE_FORMSPREE_URL as string;

type Page = "home" | "portfolio" | "contact";

function getPage(): Page {
	const hash = window.location.hash.slice(1);
	if (hash === "portfolio") return "portfolio";
	if (hash === "contact") return "contact";
	return "home";
}

function Nav({ page }: { page: Page }) {
	const [menuOpen, setMenuOpen] = useState(false);
	const close = useCallback(() => setMenuOpen(false), []);

	return (
		<>
			<nav className="nav">
				<button className="nav-hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
					{menuOpen ? "✕" : "☰"}
				</button>
				<a href="#" className="nav-logo" onClick={close}>Applied Growth</a>
				<div className="nav-links">
					<a href="#" className={`nav-link${page === "home" ? " active" : ""}`}>Home</a>
					<a href="#portfolio" className={`nav-link${page === "portfolio" ? " active" : ""}`}>Portfolio</a>
					<a href="#contact" className={`nav-link${page === "contact" ? " active" : ""}`}>Contact</a>
				</div>
			</nav>
			{menuOpen && (
				<div className="nav-mobile-menu">
					<a href="#" className="nav-mobile-link" onClick={close}>Home</a>
					<a href="#portfolio" className="nav-mobile-link" onClick={close}>Portfolio</a>
					<a href="#contact" className="nav-mobile-link" onClick={close}>Contact</a>
				<a href="#contact" className="nav-mobile-cta" onClick={close}>Contact Us</a>
				</div>
			)}
		</>
	);
}

function HomeContent() {
	return (
		<div className="page">
			<section className="hero">
				<p className="hero-eyebrow">Digital Services</p>
				<h1 className="hero-headline">Good businesses<br />shouldn't be hard<br />to find.</h1>
				<p className="hero-sub">
					We help local and medium-scale businesses build a real online presence.
					Websites, business profiles, and digital ads that work for you around the clock.
				</p>
				<div className="hero-actions">
					<a href="#contact" className="btn-primary">Contact Us →</a>
					<a href="#portfolio" className="btn-ghost">View Portfolio</a>
				</div>
			</section>

			<section className="services">
				<p className="section-label">what we do</p>
				<div className="services-grid">
					<div className="service-card">
						<span className="service-num">01</span>
						<h3 className="service-title">Website</h3>
						<p className="service-desc">A website that tells your story and showcases what you offer. Something your customers can find, share, and trust.</p>
					</div>
					<div className="service-card">
						<span className="service-num">02</span>
						<h3 className="service-title">Business Profile</h3>
						<p className="service-desc">A proper business profile that lets customers leave real reviews. Not just DMs or Facebook posts.</p>
					</div>
					<div className="service-card">
						<span className="service-num">03</span>
						<h3 className="service-title">Digital Ads + Support</h3>
						<p className="service-desc">Ads that put your business in front of the right people, with ongoing support to keep everything running as you grow.</p>
					</div>
				</div>
			</section>

			<section className="deals">
				<p className="section-label">deals</p>
				<div className="deals-grid">
					<div className="deal-card">
						<p className="deal-tier">Starter</p>
						<p className="deal-price">Website</p>
						<div className="deal-pricing">
							<span className="deal-onetime">£123 <span className="deal-label">one-time</span></span>
							<span className="deal-divider">+</span>
							<span className="deal-retainer">£23.41<span className="deal-label">/mo</span></span>
						</div>
						<ul className="deal-list">
							<li>Custom website design</li>
							<li>Mobile responsive</li>
							<li>Contact page</li>
							<li>Hosting + maintenance included</li>
						</ul>
						<a href="#contact" className="btn-ghost deal-btn">Contact Us</a>
					</div>
					<div className="deal-card">
						<p className="deal-tier">Growth</p>
						<p className="deal-price">Website + Profile</p>
						<div className="deal-pricing">
							<span className="deal-onetime">£200 <span className="deal-label">one-time</span></span>
							<span className="deal-divider">+</span>
							<span className="deal-retainer">£33<span className="deal-label">/mo</span></span>
						</div>
						<ul className="deal-list">
							<li>Everything in Starter</li>
							<li>Google Business Profile setup</li>
							<li>Review management</li>
							<li>2 rounds of revisions</li>
						</ul>
						<a href="#contact" className="btn-ghost deal-btn">Contact Us</a>
					</div>
					<div className="deal-card">
						<p className="deal-tier">Full Stack</p>
						<p className="deal-price">Website + Ads + Support</p>
						<div className="deal-pricing">
							<span className="deal-onetime">£350 <span className="deal-label">one-time</span></span>
							<span className="deal-divider">+</span>
							<span className="deal-retainer">£140<span className="deal-label">/mo</span></span>
						</div>
						<ul className="deal-list">
							<li>Everything in Growth</li>
							<li>Ad creation + campaign management</li>
							<li>Ad spend billed separately</li>
							<li>Monthly performance report</li>
						</ul>
						<a href="#contact" className="btn-ghost deal-btn">Contact Us</a>
					</div>
				</div>
			</section>

			<section className="about-strip">
				<p className="about-sub">
					Contact us at <a href={`mailto:${EMAIL}`} className="email-link">{EMAIL}</a> for more inquiries.
				</p>
			</section>
		</div>
	);
}

interface Client {
	name: string;
	link: string;
	description: string;
	image?: string;
}

function isValidUrl(str: string): boolean {
	try {
		const url = new URL(str);
		return url.protocol === "http:" || url.protocol === "https:";
	} catch {
		return false;
	}
}

function bgFromName(name: string): string {
	let h = 0;
	for (const c of name) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0;
	const u = h >>> 0;
	const r = (u % 20) + 8;
	const g = ((u >> 8) % 20) + 8;
	const b = ((u >> 16) % 20) + 8;
	return `rgb(${r},${g},${b})`;
}

function CardImage({ name, link, image }: { name: string; link: string; image?: string }) {
	const [failed, setFailed] = useState(false);
	const reset = useCallback(() => setFailed(false), []);
	useEffect(() => { reset(); }, [link, reset]);

	const src = image ?? null;

	if (!src || failed) {
		return <div className="card-image" style={{ background: bgFromName(name) }} />;
	}

	return (
		<img
			className="card-image"
			src={src}
			alt={name}
			onError={() => setFailed(true)}
		/>
	);
}

function PortfolioContent() {
	const [clients, setClients] = useState<Client[]>([]);

	useEffect(() => {
		fetch("/clients.json")
			.then((r) => r.json())
			.then(setClients)
			.catch(console.error);
	}, []);

	return (
		<div className="page">
			<div className="page-header">
				<a href="#" className="back-link">← Home</a>
				<h2 className="page-title">Portfolio</h2>
				<p className="page-subtitle">Businesses we've helped grow online.</p>
			</div>
			<div className="portfolio-grid">
				{clients.map((c, i) => {
					const linked = isValidUrl(c.link);
					const Tag = linked ? "a" : "div";
					const tagProps = linked
						? { href: c.link, target: "_blank", rel: "noopener noreferrer" }
						: {};
					return (
						<Tag key={i} className="portfolio-card" {...tagProps}>
							<CardImage name={c.name} link={c.link} image={c.image} />
							<div className="card-body">
								<h3 className="card-title">{c.name}</h3>
								<p className="card-desc">{c.description}</p>
							</div>
						</Tag>
					);
				})}
			</div>
		</div>
	);
}


function ContactContent() {
	const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
	const [form, setForm] = useState({ name: "", email: "", message: "" });

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setStatus("sending");
		try {
			const res = await fetch(FORMSPREE_URL, {
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json" },
				body: JSON.stringify(form),
			});
			setStatus(res.ok ? "sent" : "error");
		} catch {
			setStatus("error");
		}
	}

	if (status === "sent") {
		return (
			<div className="page">
				<div className="thankyou">
					<p className="thankyou-eyebrow">Message received</p>
					<h2 className="thankyou-heading">Thank you for reaching out.</h2>
					<p className="thankyou-sub">We'll get back to you shortly.</p>
					<a href="#" className="btn-ghost">← Back to Home</a>
				</div>
			</div>
		);
	}

	return (
		<div className="page">
			<div className="page-header">
				<a href="#" className="back-link">← Home</a>
				<h2 className="page-title">Contact</h2>
				<p className="page-subtitle">Tell us about your business and we'll get back to you.</p>
			</div>
			<div className="contact-layout">
				<div className="contact-info">
					<h3 className="contact-info-heading">Let's work together.</h3>
					<p className="contact-info-body">
						Whether you need a new website, want to set up a business profile, or are ready to run your first ad campaign — we're here to help.
					</p>
					<div className="contact-info-items">
						<div className="contact-info-item">
							<span className="contact-info-label">Email</span>
							<a href={`mailto:${EMAIL}`} className="email-link">{EMAIL}</a>
						</div>
						<div className="contact-info-item">
							<span className="contact-info-label">Response time</span>
							<span className="contact-info-value">Within 24 hours</span>
						</div>
					</div>
				</div>
				<div className="contact-form-wrap">
					<form className="contact-form" onSubmit={handleSubmit}>
							<div className="contact-form-row">
								<label className="form-label">
									Name
									<input
										className="form-input"
										type="text"
										required
										value={form.name}
										onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
									/>
								</label>
								<label className="form-label">
									Email
									<input
										className="form-input"
										type="email"
										required
										value={form.email}
										onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
									/>
								</label>
							</div>
							<label className="form-label">
								Message
								<textarea
									className="form-textarea"
									required
									rows={6}
									value={form.message}
									onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
								/>
							</label>
							{status === "error" && <p className="form-error">Something went wrong. Try again.</p>}
							<button className="btn-primary form-submit" type="submit" disabled={status === "sending"}>
								{status === "sending" ? "Sending..." : "Send Message →"}
							</button>
						</form>
				</div>
			</div>
		</div>
	);
}

export default function App() {
	const [page, setPage] = useState<Page>(getPage);

	useEffect(() => {
		const handler = () => setPage(getPage());
		window.addEventListener("hashchange", handler);
		return () => window.removeEventListener("hashchange", handler);
	}, []);

	return (
		<div>
			<Nav page={page} />
			{page === "home" && <HomeContent />}
			{page === "portfolio" && <PortfolioContent />}

			{page === "contact" && <ContactContent />}
			<footer className="footer">
				<span className="footer-name">Applied Growth © 2025</span>
			</footer>
		</div>
	);
}
