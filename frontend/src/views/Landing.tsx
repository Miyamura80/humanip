// Public landing page: a left index nav, a carousel of product cards, then
// numbered label / body sections and a console band. Paper background with a
// dot grid, cyan signal accent, pill buttons, rounded "signal" cards.
// Static: no backend calls.

import type { ReactNode } from "react";
import { Logo, Mark, type MarkName } from "../components/icons";
import ThinkingOrb from "../vendor/ThinkingOrb";
import {
	AgentVisual,
	BridgeVisual,
	ClientVisual,
	RiskVisual,
	SelfHostVisual,
} from "./landing/cards";

const REPO = "https://github.com/miyamura80/humanip";
const DOCS = `${REPO}/tree/main/docs`;

const NAV: [string, string][] = [
	["Docs", DOCS],
	["Product", "#product"],
	["Providers", "#providers"],
	["Pricing", "#pricing"],
	["Self-host", `${REPO}/blob/main/docs/self-host.md`],
	["Console", "#/login"],
];

const CARDS: {
	tag: string;
	title: string;
	body: string;
	cta: string;
	href: string;
	visual: ReactNode;
}[] = [
	{
		tag: "session_",
		title: "Browser agents",
		body: "One exit per run. The agent keeps the same human IP from login to checkout.",
		cta: "Quickstart",
		href: "#/signup",
		visual: <AgentVisual />,
	},
	{
		tag: "pinned",
		title: "Bridges",
		body: "Matrix and messaging bridges hold one mobile IP for months, and fail closed if it goes.",
		cta: "Named routes",
		href: `${REPO}/blob/main/examples/routes.yaml`,
		visual: <BridgeVisual />,
	},
	{
		tag: "risk_",
		title: "Risk dial",
		body: "Trade reliability for price per site. The default is the cheapest exit that actually works.",
		cta: "Try it",
		href: "#/signup",
		visual: <RiskVisual />,
	},
	{
		tag: "socks5 · http",
		title: "Any client",
		body: "Plain SOCKS5 and HTTP. Settings ride in the username, the key is the password. No SDK.",
		cta: "Connect",
		href: "#/signup",
		visual: <ClientVisual />,
	},
	{
		tag: "localhost",
		title: "Self-host",
		body: "Gateway, ledger, auth and console run on one machine with your own provider accounts.",
		cta: "Read docs",
		href: `${REPO}/blob/main/docs/self-host.md`,
		visual: <SelfHostVisual />,
	},
];

const FEATURES: [MarkName, string, string][] = [
	[
		"exit-residential",
		"Any exit",
		"Residential, ISP and eSIM mobile IPs. Never datacenter",
	],
	[
		"tunnel",
		"Sticky sessions",
		"Pin an exit per session with one username field",
	],
	["exit-mobile", "Long pins", "Named routes keep one IP for months"],
	[
		"shield-off",
		"Pin-loss policy",
		"Fail closed, or fall back to the same ASN, city or country",
	],
	[
		"developer",
		"Risk dial",
		"One number from 0 to 100 trades fraud score for price",
	],
	[
		"robot",
		"Price lookup",
		"Give a URL, get the cheapest exit that works there",
	],
	[
		"shield-check",
		"Health scoring",
		"Every exit is scored per domain from live traffic",
	],
	[
		"shield-user",
		"Reputation checks",
		"IPQS and Scamalytics before an exit is handed out",
	],
	[
		"administrator",
		"Spend caps",
		"Per-key limits and a prepaid balance. No surprise bills",
	],
	["shield-alert", "Abuse rules", "Sensitive domains need verified accounts"],
];

const PROVIDERS = [
	"Bright Data",
	"Oxylabs",
	"Decodo",
	"IPRoyal",
	"NetNut",
	"Rayobyte",
	"Proxy-Cheap",
	"Your own",
];

const STEPS: { title: string; body: string; cta: string; href: string }[] = [
	{
		title: "Create an account",
		body: "Email and password. Starts at $0.",
		cta: "Create account",
		href: "#/signup",
	},
	{
		title: "Top up and make a key",
		body: "Prepaid by card or USDC. The key is shown once.",
		cta: "Console",
		href: "#/login",
	},
	{
		title: "Point your client",
		body: "Any SOCKS5 or HTTP client: Playwright, browser-use, mautrix, curl.",
		cta: "Examples",
		href: `${REPO}#readme`,
	},
];

const STATS: [string, string][] = [
	["5%", "On top of provider cost"],
	["7", "Provider adapters"],
	["$0", "Monthly fee"],
];

function Btn({
	href,
	children,
	quiet,
}: {
	href: string;
	children: ReactNode;
	quiet?: boolean;
}) {
	const external = href.startsWith("http");
	return (
		<a
			href={href}
			className={`lp-btn${quiet ? " lp-btn-quiet" : ""}`}
			{...(external ? { target: "_blank", rel: "noreferrer" } : {})}
		>
			{children}
			<span aria-hidden="true" className="lp-arrow">
				{external ? "↗" : "→"}
			</span>
		</a>
	);
}

function Section({
	n,
	label,
	children,
}: {
	n: number;
	label: string;
	children: ReactNode;
}) {
	return (
		<section className="lp-section">
			<h2 className="lp-label">
				<span className="lp-label-n">{String(n).padStart(2, "0")}</span>
				{label}
			</h2>
			<div className="lp-body">{children}</div>
		</section>
	);
}

export function Landing({ signedIn }: { signedIn: boolean }) {
	return (
		<div className="lp">
			<aside className="lp-side">
				<a href="#/" className="lp-logo">
					<span className="lp-logo-mark">
						<Mark name="tunnel" size={16} />
					</span>
					humanip
				</a>
				<nav aria-label="Site" className="lp-index">
					{NAV.map(([label, href], n) => (
						<a
							key={label}
							href={label === "Console" && signedIn ? "#/account" : href}
						>
							<span className="lp-n">.{String(n + 1).padStart(2, "0")}</span>
							{label}
						</a>
					))}
				</nav>
				<div className="lp-foot">
					<a href={REPO} target="_blank" rel="noreferrer">
						<span className="lp-dot" aria-hidden="true" />
						GitHub
					</a>
					<a
						href={`${REPO}/blob/main/LICENSE`}
						target="_blank"
						rel="noreferrer"
					>
						<span className="lp-dot" aria-hidden="true" />
						License
					</a>
					<a
						href={`${REPO}/blob/main/docs/abuse.md`}
						target="_blank"
						rel="noreferrer"
					>
						<span className="lp-dot" aria-hidden="true" />
						Acceptable use
					</a>
					<span className="lp-copy">MIT · 2026 humanip</span>
				</div>
			</aside>

			<div className="lp-top">
				<a href={signedIn ? "#/account" : "#/login"} className="lp-signin">
					{signedIn ? "Open console" : "Sign in"}
				</a>
				<a href={REPO} target="_blank" rel="noreferrer" aria-label="GitHub">
					<GitHubMark />
				</a>
			</div>

			<main className="lp-main">
				<div className="lp-eyebrow-top">
					<span className="lp-live" aria-hidden="true" />
					Residential · ISP · Mobile exits
				</div>
				<h1 className="lp-hero">
					The open source proxy router for <em>agents</em>
				</h1>
				<p className="lp-lede">
					Send browser agents and bridges out through real residential, ISP and
					mobile IPs. Sticky per session or pinned for months. Bring your own
					provider accounts, or use ours at cost plus 5%.
				</p>

				<div className="lp-cards" id="product">
					{CARDS.map((c) => (
						<article key={c.title} className="lp-card">
							<div className="lp-card-vis">
								<span className="lp-tag">{c.tag}</span>
								{c.visual}
							</div>
							<h3>{c.title}</h3>
							<p>{c.body}</p>
							<Btn href={c.href}>{c.cta}</Btn>
						</article>
					))}
				</div>

				<div className="lp-works">
					<span>Works with</span>
					<Logo name="claude-code" size={20} label="Claude Code" />
					<Logo name="codex" size={20} label="Codex" />
					<Logo name="cursor" size={20} label="Cursor" />
					<Logo name="beeper" size={20} label="Beeper" />
					<Logo name="apify" size={20} label="Apify" />
				</div>

				<Section n={1} label="What is humanip?">
					<p className="lp-p">
						humanip is an open source proxy router. It picks a non-datacenter
						exit for every connection, keeps it as long as you need, and bills
						what you use. <a href={DOCS}>Read the docs</a>.
					</p>
					<dl className="lp-features">
						{FEATURES.map(([icon, t, d]) => (
							<div key={t}>
								<dt>
									<Mark name={icon} size={16} />
									{t}
								</dt>
								<dd>{d}</dd>
							</div>
						))}
					</dl>
				</Section>

				<Section n={2} label="Get started">
					<p className="lp-p">
						The easiest way to start is to{" "}
						<a href="#/signup">create an account</a>, top up a few dollars and
						point any proxy client at the gateway. Or{" "}
						<a href={`${REPO}/blob/main/docs/self-host.md`}>run it yourself</a>.
					</p>
					<ol className="lp-steps">
						{STEPS.map((s, n) => (
							<li key={s.title}>
								<span className="lp-n">0{n + 1}</span>
								<div>
									<h3>{s.title}</h3>
									<p>{s.body}</p>
								</div>
								<Btn href={s.href} quiet={n > 0}>
									{s.cta}
								</Btn>
							</li>
						))}
					</ol>
				</Section>

				<div id="providers">
					<Section n={3} label="Bring your own provider">
						<p className="lp-p">
							Use the proxy accounts you already have. humanip routes across all
							of them and picks per site, or you can{" "}
							<a href={`${REPO}/blob/main/docs/verify-providers.md`}>
								add an adapter
							</a>
							.
						</p>
						<div className="lp-grid">
							{PROVIDERS.map((p) => (
								<div key={p}>{p}</div>
							))}
						</div>
					</Section>
				</div>

				<div id="pricing">
					<Section n={4} label="Pricing">
						<p className="lp-p">
							You pay the provider's price per GB plus <b>5%</b>. Prepaid
							credit, no subscription. Top up by card or USDC.
						</p>
						<div className="lp-stats">
							{STATS.map(([v, l]) => (
								<div key={l}>
									<div className="lp-stat">{v}</div>
									<div className="lp-stat-l">{l}</div>
								</div>
							))}
						</div>
					</Section>
				</div>

				<Section n={5} label="Open source">
					<p className="lp-p">
						The gateway, ledger, billing and console are{" "}
						<a href={`${REPO}/blob/main/LICENSE`}>MIT licensed</a>. The live
						price and reputation database is the hosted part.
					</p>
					<div className="lp-row">
						<Btn href={REPO}>Star on GitHub</Btn>
						<Btn href={`${REPO}/blob/main/docs/self-host.md`} quiet>
							Self-host
						</Btn>
					</div>
				</Section>

				<section className="lp-band">
					<div className="lp-band-orb" aria-hidden="true">
						<ThinkingOrb state="searching" size={220} color="#7fdfff" />
					</div>
					<div className="lp-eyebrow">Console</div>
					<h2>
						Human IPs for your agents,
						<br />
						billed by the byte
					</h2>
					<p>
						Keys with spend caps, live usage per domain, and a price lookup for
						any site you need to reach.
					</p>
					<a
						href={signedIn ? "#/account" : "#/signup"}
						className="lp-btn lp-btn-inv"
					>
						{signedIn ? "Open console" : "Start for $0"}
					</a>
				</section>
			</main>
		</div>
	);
}

function GitHubMark() {
	return (
		<svg width="22" height="22" viewBox="0 0 16 16" aria-hidden="true">
			<path
				fill="currentColor"
				d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
			/>
		</svg>
	);
}
