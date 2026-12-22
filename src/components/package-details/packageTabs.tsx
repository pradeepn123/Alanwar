import { InquiryButton } from '@/components/inquiry/InquiryButton';
import { Icon } from '@/components/ui/Icon';
import { TextLink } from '@/components/ui/TextLink';
import type { HolidayPackage, PackageDetails } from '@/data/package-types';
import type { DetailTab } from './DetailTabs';
import { Itinerary } from './Itinerary';

const highlights = [
  { icon: 'plane-arrival', text: 'Return flights & airport transfers' },
  { icon: 'hotel', text: 'Handpicked 4★ / 5★ hotels' },
  { icon: 'utensils', text: 'Daily breakfast included' },
  { icon: 'headset', text: '24/7 Muscat concierge support' },
];

function Overview({ pkg }: { pkg: HolidayPackage }) {
  return (
    <>
      <h3>Overview</h3>
      <p>
        {pkg.details?.overview ??
          `A ${pkg.days}-day, ${pkg.nights}-night holiday in ${pkg.location}, with hotel stays and transfers arranged by our Muscat team.`}
      </p>
      <div className="highlights">
        {highlights.map((item) => <div className="highlight" key={item.icon}><Icon name={item.icon} /><span>{item.text}</span></div>)}
      </div>
    </>
  );
}

function ItineraryOnRequest({ pkg }: { pkg: HolidayPackage }) {
  return (
    <>
      <h3>Day-by-day itinerary</h3>
      <p>Tell us your travel dates and we will send you the full {pkg.days}-day programme with hotel options and a confirmed price.</p>
      <div className="btn-row"><InquiryButton className="btn-primary" packageName={pkg.title}>Request the itinerary</InquiryButton></div>
    </>
  );
}

function Rates({ details }: { details: PackageDetails }) {
  return (
    <>
      <h3>Package Rates (OMR)</h3>
      {details.seasons.map((season) => (
        <div key={season.name} className="price-table-wrap">
          <p><strong>{season.name}:</strong> {season.period}</p>
          <table className="price-table">
            <thead><tr><th>Group Size</th><th>Total Package Price (OMR)</th><th>Price Per Person (OMR)</th></tr></thead>
            <tbody>
              {season.rates.map((rate) => (
                <tr key={rate.group}><td>{rate.group}</td><td>{rate.total}</td><td><strong>{rate.perPerson}</strong></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      <div className="note-box"><Icon name="utensils" /><span>{details.ratesNote}</span></div>
    </>
  );
}

function Inclusions({ details }: { details: PackageDetails }) {
  return (
    <>
      <h3>The cost includes</h3>
      <div className="incl-card">
        <ul className="check-list">
          {details.includes.map((item) => <li key={item}><Icon name="circle-check" /> {item}</li>)}
        </ul>
      </div>
      <h3>The cost does not include</h3>
      <div className="incl-card">
        <ul className="check-list x">
          {details.excludes.map((item) => <li key={item}><Icon name="circle-xmark" /> {item}</li>)}
        </ul>
      </div>
    </>
  );
}

function Notes({ details }: { details: PackageDetails }) {
  return (
    <>
      <h3>Additional notes &amp; policies</h3>
      <ul className="check-list">
        {details.notes.map((note) => <li key={note.icon}><Icon name={note.icon} /> {note.text}</li>)}
      </ul>
    </>
  );
}

function Terms() {
  return (
    <>
      <h3>Terms &amp; conditions</h3>
      <p>Free cancellation up to 14 days before departure. Standard airline and hotel booking policies apply for peak holiday dates.</p>
      <p><TextLink href="/policies/cancellation">Read the full cancellation policy</TextLink></p>
    </>
  );
}

/** Rates, inclusions and notes only appear for packages that have a full programme. */
export function packageTabs(pkg: HolidayPackage): DetailTab[] {
  const { details } = pkg;
  const overview = { id: 'overview', label: 'Overview', content: <Overview pkg={pkg} /> };
  const terms = { id: 'terms', label: 'Terms', content: <Terms /> };

  if (!details) {
    return [overview, { id: 'itinerary', label: 'Itinerary', content: <ItineraryOnRequest pkg={pkg} /> }, terms];
  }

  return [
    {
      id: 'itinerary',
      label: 'Itinerary',
      content: (
        <>
          <h3>Day-by-day itinerary ({details.validity})</h3>
          <Itinerary days={details.itinerary} />
        </>
      ),
    },
    overview,
    { id: 'dates', label: 'Dates & Prices', content: <Rates details={details} /> },
    { id: 'inclusions', label: 'Inclusions', content: <Inclusions details={details} /> },
    { id: 'notes', label: 'Trip Notes', content: <Notes details={details} /> },
    terms,
  ];
}
