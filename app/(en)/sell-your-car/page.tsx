import PhotoCollection from "@/app/components/PhotoCollection";
import BusinessStory from "@/app/components/BusinessStory";
import Link from 'next/link';
import { PageHero, SubPage } from "@/app/components/Subpage";
import { pageMetadata } from "@/app/data/site";

export const metadata = pageMetadata({
  path: "/sell-your-car/",
  title: "Vehicle Appraisal Photo Checklist | DT Car",
  description: "See which photos and vehicle details to send when you ask DT Car for a car appraisal in Metro Manila. Message or email the We Buy Cars team.",
});

const messenger = "https://m.me/61596445001029?ref=sell_car_landing";
const email = "mailto:management@dtcar.ph?subject=" + encodeURIComponent("Car appraisal | Sell Your Car page") +
  "&body=" + encodeURIComponent("I'd like to sell my car.\nModel and year: \nMileage: \nCity: \nCondition: \nOutstanding loan (if any): \nLast day available for inspection (if leaving): \nAsking price (optional): \nPhotos attached: ");

export default function SellYourCar() {
  return (
    <SubPage>
      <PageHero label="DT Car" title="Photos and details to send for a car appraisal"
        text="Send the year, model, mileage and city, with photos of the exterior, cabin and odometer. The We Buy Cars team uses the details to discuss an inspection in Metro Manila."
        image="/images/web/used-car.webp" />
      <section className="contactPage">
        <div>
          <h2>Ask for an appraisal</h2>
          <p>Message the used-car team in English or Filipino. Send recent exterior, interior and odometer photos. If you are still paying off the car, mention the loan. If you are leaving the Philippines, include the last day you can show the vehicle.</p>
        </div>
        <div className="contactChannels">
          <a href={messenger}><div><h3>Send photos on Messenger</h3><p>DT Car – We Buy Cars</p></div><span aria-hidden="true">→</span></a>
          <a href={email}><div><h3>Email your car details</h3><p>Open a message with the details to fill in.</p></div><span aria-hidden="true">→</span></a>
        </div>
        <aside><strong>What happens next?</strong><p>Our team reviews your details and discusses a time and place to see the car. The final offer depends on its condition and records. You can review the offer before deciding to sell.</p><Link href="/products-services/sell-your-car/">See the appraisal process and request an offer →</Link></aside>
      </section>
<PhotoCollection ids={[2057,2023,1880,9815]} title="Which photos to send for an appraisal" intro="Start with a front-quarter view, the instrument cluster and the cabin. Add side views and close-ups of any damage so the team can assess your car."/>
    </SubPage>
  );
}
