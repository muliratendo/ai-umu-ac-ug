import { Head, Link } from '@inertiajs/react';
import Layout from '../Components/Layout';

export default function LeadershipRole({ role }) {
    return (
        <Layout>
            <Head title={role.title} />
            <section className="section-pad" aria-labelledby="role-heading">
                <div className="container">
                    <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Leadership directory</p>
                    <h1 id="role-heading">{role.title}</h1>
                    <div className="role-profile">
                        <p className="mini-label">Role holder</p>
                        <p className="role-holder">{role.name}</p>
                    </div>
                    <p><Link className="text-link" href="/leadership">Return to leadership directory <span aria-hidden="true">←</span></Link></p>
                </div>
            </section>
        </Layout>
    );
}
