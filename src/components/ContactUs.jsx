import contactLinks from "../data/contactLinks";

function ContactUs() {
    return (
        <section id="contact">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <p className="section-label">Contact</p>
                        <h2 className="section-title">Let's build<br />something together.</h2>
                        <p>Have a project or a role in mind? Send a message — I usually reply within a day.</p>
                        <ul className="contact-links">
                            {contactLinks.map((link)=> {
                                return (
                                    <li key={link.id}><a href="#">{link.icon} {link.info}</a></li>
                                )
                            })}
                        </ul>
                    </div>

                    <form className="contact-form">
                        {/* <!-- পাঠানো সফল হলে এটা দেখাবে --> */}
                        <div className="form-success">✅ Thanks! Your message has been sent.</div>

                        <div className="form-field">
                            <label htmlFor="name">Name</label>
                            <input id="name" name="name" placeholder="Your name" />
                        </div>

                        {/* <!-- ভুল হলে: className="form-field invalid" --> */}
                        <div className="form-field invalid">
                            <label htmlFor="email">Email</label>
                            <input id="email" name="email" placeholder="you@example.com" />
                            <p className="field-error">Please enter a valid email address</p>
                        </div>

                        <div className="form-field">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" name="message" placeholder="Tell me about your project..."></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary">Send message →</button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ContactUs;