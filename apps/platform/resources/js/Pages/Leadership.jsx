import { Head, Link } from '@inertiajs/react';
import Layout from '../Components/Layout';

export default function Leadership({ roles }) {
    return (
        <Layout>
            <Head title="Leadership" />
            <section className="section-pad" aria-labelledby="leadership-heading">
                <div className="container">
                    <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />UMU AI Community</p>
                    <h1 id="leadership-heading">Leadership directory</h1>
                    <p className="hero-lede">
                        Proposed roles and groupings from the community demo. Appointments remain subject to confirmation.
                    </p>
                </div>
            </section>
            <section className="section-pad section-paper" aria-labelledby="roles-heading">
                <div className="container">
                    <h2 id="roles-heading">Roles and groupings</h2>
                    <div className="role-grid">
                        {roles.map((role) => (
                            <article className="role-card" key={role.slug}>
                                <h3><Link href={`/leadership/${role.slug}`}>{role.title}</Link></h3>
                                <p>{role.name}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
