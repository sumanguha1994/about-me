import { useState, useRef } from "react";
import contactLinks from "../data/contactLinks";
import { validateContact } from "../utils/FormValidation";

function ContactUs() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [contactSubmit, setContactSubmitted] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const msgRef = useRef(null);
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const references = { name: nameRef, email: emailRef, message: msgRef };

    function handleFormChange(e) {
        const { name, value } = e.target;
        setShowConfirmation(false);
        setForm({ ...form, [name]: value });
    }

    const errors = validateContact(form);
    const isValid = Object.keys(errors).length === 0;

    function formSubmit(e) {
        e.preventDefault();
        setSubmitted(true);

        if (!isValid) {
            const firstBad = ['name', 'email', 'message'].find((field) => errors[field]);
            references[firstBad].current.focus();
            return;
        }

        setContactSubmitted({
            id: Date.now(),
            name: form.name,
            email: form.email,
            message: form.message
        });

        setShowConfirmation(true);
        setForm({ name: '', email: '', message: '' });
        setSubmitted(false);
    }

    function showError(fieldName) {
        return submitted && errors[fieldName];
    }

    return (
        <section id="contact">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <p className="section-label">Contact</p>
                        <h2 className="section-title">Let's build<br />something together.</h2>
                        <p>Have a project or a role in mind? Send a message — I usually reply within a day.</p>
                        <ul className="contact-links">
                            {contactLinks.map((link) => {
                                return (
                                    <li key={link.id}><a href={link.url} target="__blank" rel="noreferrer">{link.icon} {link.info}</a></li>
                                )
                            })}
                        </ul>
                    </div>

                    <form className="contact-form" onSubmit={formSubmit} noValidate>

                        {showConfirmation && (<div className="form-success">✅ Thanks! Your message has been sent.</div>)}

                        <div className={showError('name') ? 'form-field invalid' : 'form-field'}>
                            <label htmlFor="name">Name</label>
                            <input id="name" name="name" ref={nameRef} placeholder="Your name" value={form.name} onChange={handleFormChange} />
                            {showError('name') && <p className="field-error">{errors.name}</p>}
                        </div>

                        <div className={submitted && errors.email ? 'form-field invalid' : 'form-field'}>
                            <label htmlFor="email">Email</label>
                            <input id="email" name="email" ref={emailRef} placeholder="you@example.com" value={form.email} onChange={handleFormChange} />
                            {showError('email') && <p className="field-error">{errors.email}</p>}
                        </div>

                        <div className={submitted && errors.message ? 'form-field invalid' : 'form-field'}>
                            <label htmlFor="message">Message</label>
                            <textarea id="message" name="message" ref={msgRef} placeholder="Tell me about your project..." value={form.message} onChange={handleFormChange}></textarea>
                            {showError('message') && <p className="field-error">{errors.message}</p>}
                        </div>

                        <button type="submit" className="btn btn-primary">Send message →</button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ContactUs;