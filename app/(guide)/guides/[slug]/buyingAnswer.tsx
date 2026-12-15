import type { Guide } from "@/app/data/guides";
import { peso, vinfastAdModels, vinfastModelPath } from "@/app/data/vinfast-ad-models";

// Keep the compact price comparisons in sync with the product pages.
export function buyingAnswer(guide: Guide) {
  const link = guide.quickAnswerLink;
  if (!link) return null;
  const modelLink = <a href={link.href}>{link.label}</a>;

  switch (guide.slug) {
    case "vinfast-vf3-price-philippines": {
      const trims = vinfastAdModels.find(model => model.slug === "vf3")?.variants;
      if (!trims?.length) return null;
      return <>
        <table className="quickPrices" aria-label="VF 3 starting prices in the Philippines">
          <thead><tr><th scope="col">Trim</th><th scope="col">Battery subscription</th><th scope="col">Battery included</th></tr></thead>
          <tbody>{trims.map(trim => (
            <tr key={trim.name}>
              <th scope="row">{trim.name.replace(/^VF 3 /, "")}</th>
              <td>{peso(trim.withPlan)}</td>
              <td>{peso(trim.withBattery)}</td>
            </tr>
          ))}</tbody>
        </table>
        <p>{modelLink}</p>
        <p>Financing your VF 3? Ask for the down payment, loan term and monthly instalment. The recurring battery fee is separate if you choose a subscription.</p>
        <p className="guideSource">Base pricing comes from the Philippine price list. Philippine launch reports dated 8 December 2026 give the Eco and Plus prices. Confirm current pricing and availability with DT Car.</p>
      </>;
    }
    case "vinfast-vf7-eco-plus-price": {
      const trims = vinfastAdModels.find(model => model.slug === "vf7")?.variants;
      const eco = trims?.find(trim => trim.name === "VF 7 Eco");
      const plus = trims?.find(trim => trim.name === "VF 7 Plus");
      if (!eco || !plus) return null;
      return <>
        <p><b>With a battery subscription</b><br/>Eco {peso(eco.withPlan)} · Plus {peso(plus.withPlan)}<br/>Plus costs <b>{peso(plus.withPlan - eco.withPlan)} more</b> upfront.</p>
        <p><b>With the battery included</b><br/>Eco {peso(eco.withBattery)} · Plus {peso(plus.withBattery)}<br/>Plus costs <b>{peso(plus.withBattery - eco.withBattery)} more</b> upfront.</p>
        <p>{modelLink}</p>
        <p className="guideSource">These are Philippine list prices. Request dated quotes for both trims with the same battery option. Confirm stock and financing separately.</p>
      </>;
    }
    case "limo-green-herio-green-purchase-price":
      return <>
        <p>{guide.summary} <a href={vinfastModelPath("limo-green")}>See both Limo Green battery options and request a written quote for your city.</a></p>
        <p>Herio Green starts at ₱895,000 with a battery subscription or ₱1,045,000 with the battery included. {modelLink}</p>
        <p>For a <a href="/business/electric-fleet-quotation-philippines/">fleet quote</a>, include the number of vehicles and your preferred delivery date.</p>
        <p>Looking to rent instead? <a href="/business/green-gsm-rental-pasada/">Check the Green GSM rental terms.</a></p>
      </>;
    case "vinfast-vf5-plus-vs-vf6-eco-quote": {
      const eco = guide.priceComparison?.models.find(model => model.name === "VF 6 Eco");
      if (!eco) return null;
      return <>
        <p><b>VF 6 Eco</b> starts at {eco.withSubscription} with a battery subscription or {eco.batteryIncluded} with the battery included. {modelLink}</p>
        <p>{guide.summary}</p>
      </>;
    }
    default:
      return null;
  }
}
