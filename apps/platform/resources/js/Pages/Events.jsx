import { Head } from '@inertiajs/react';
import Layout from '../Components/Layout';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DAYS = Array.from({ length: 35 }, (_, index) => index < 31 ? index + 1 : null);

export default function Events({ source }) {
    return (
        <Layout>
            <Head title="Events" />
            <section className="section-pad" aria-labelledby="events-heading">
                <div className="container">
                    <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Community calendar</p>
                    <h1 id="events-heading">Events</h1>
                    <p className="events-placeholder" role="status" data-events-source={source}>
                        Placeholder: events will come from the university publishing platform
                    </p>
                </div>
            </section>
            <section className="section-pad section-paper" aria-labelledby="calendar-heading">
                <div className="container">
                    <h2 id="calendar-heading">Month view</h2>
                    <div className="calendar-scroll">
                        <table className="calendar-grid">
                            <caption>Placeholder month grid; no event dates are loaded.</caption>
                            <thead>
                                <tr>{WEEKDAYS.map((day) => <th scope="col" key={day}>{day}</th>)}</tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: 5 }, (_, week) => (
                                    <tr key={week}>
                                        {DAYS.slice(week * 7, week * 7 + 7).map((day, index) => (
                                            <td key={index}>{day ?? <span className="visually-hidden">No date</span>}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
