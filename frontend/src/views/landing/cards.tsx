// The dark product cards in the landing carousel. Each visual is a small,
// self-contained picture of one way to use humanip; no backend calls.

import { useMemo } from "react";
import { OrbitalFrontier } from "../../components/orbit";
import { eligibleOffers, OFFERS } from "../../lib/mock";
import { defaultPick, RELIABILITY_FLOOR } from "../../lib/pareto";
import { resolveRisk } from "../../lib/policy";

/** Same session_ value, same exit: three requests, one IP. */
export function AgentVisual() {
	return (
		<div className="lv lv-agent">
			<div className="lv-user">
				<span className="lv-dim">user-</span>
				<span className="c1">session_r42</span>
				<span className="lv-dim">-</span>
				<span className="c2">risk_40</span>
				<span className="lv-dim">-</span>
				<span className="c3">country_us</span>
			</div>
			<ol className="lv-reqs">
				{["GET /login", "POST /session", "GET /checkout"].map((r) => (
					<li key={r}>
						<span>{r}</span>
						<span className="lv-ip">172.58.201.44</span>
					</li>
				))}
			</ol>
		</div>
	);
}

/** A pinned mobile exit, counting days. */
export function BridgeVisual() {
	return (
		<div className="lv lv-bridge">
			<span className="lv-pulse" aria-hidden="true" />
			<div className="lv-days">
				41<span>d</span>
			</div>
			<div className="lv-pin">172.58.201.44</div>
			<div className="lv-dim">mobile · AS21928 · fail closed</div>
		</div>
	);
}

/** The cost/reliability frontier for one site at a low risk setting. */
export function RiskVisual() {
	const eligible = useMemo(
		() =>
			new Set(
				eligibleOffers(
					resolveRisk(20, ["mobile", "isp", "residential"], {
						minStickyMinutes: 0,
					}),
					0,
				),
			),
		[],
	);
	const pick = useMemo(
		() =>
			defaultPick(
				OFFERS.filter((o) => eligible.has(o)),
				"linkedin.com",
			),
		[eligible],
	);
	return (
		<div className="lv lv-risk">
			<OrbitalFrontier
				offers={OFFERS}
				domain="linkedin.com"
				eligible={eligible}
				pick={pick}
				auto={pick}
				floor={RELIABILITY_FLOOR}
				size={250}
			/>
		</div>
	);
}

/** The whole stack on one machine. */
export function SelfHostVisual() {
	return (
		<pre className="lv lv-term">
			<span className="lv-dim">$</span> scripts/dev-stack.sh start{"\n"}
			<span className="ok">ok</span> gateway{"    "}:1080 :8080{"\n"}
			<span className="ok">ok</span> control{"    "}:8787{"\n"}
			<span className="ok">ok</span> web-api{"    "}:3000{"\n"}
			<span className="ok">ok</span> console{"    "}:1420{"\n"}
			<span className="lv-dim">$</span> make e2e{"\n"}
			<span className="ok">[ok]</span> signup -&gt; key -&gt; traffic{"\n"}
			<span className="caret" aria-hidden="true" />
		</pre>
	);
}

/** Any client: curl through the gateway. */
export function ClientVisual() {
	return (
		<pre className="lv lv-code">
			<span className="kw">curl</span> -x socks5://{"\n"}
			{"  "}
			<span className="c1">user-session_demo</span>:
			<span className="c4">$KEY</span>
			{"\n"}
			{"  "}@gw.humanip.io:1080 \{"\n"}
			{"  "}https://ifconfig.me{"\n\n"}
			<span className="lv-dim">172.58.201.44</span>
		</pre>
	);
}
