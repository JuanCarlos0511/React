import React, { useState } from 'react';
import './Contact.css';

interface ContactProps {}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact: React.FC<ContactProps> = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío de formulario
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'juan.carlos@email.com',
      link: 'mailto:juan.carlos@email.com'
    },
    {
      icon: '📱',
      title: 'WhatsApp',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: '/juancarlosguzman',
      link: 'https://linkedin.com/in/juancarlosguzman'
    },
    {
      icon: '🐙',
      title: 'GitHub',
      value: '/juancguzman',
      link: 'https://github.com/juancguzman'
    }
  ];

  return (
    <section id="contacto" className="contact section">
      <div className="container">
        <div className="contact-header">
          <h2 className="section-title fade-in-up">
            Trabajemos <span className="gradient-text">Juntos</span>
          </h2>
          <p className="section-subtitle fade-in-up">
            ¿Tienes un proyecto en mente? Me encantaría escuchar tus ideas y ayudarte a hacerlas realidad
          </p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info fade-in-left">
            <h3 className="info-title">Información de Contacto</h3>
            <p className="info-description">
              Estoy disponible para proyectos freelance y oportunidades de colaboración. 
              No dudes en contactarme por cualquiera de estos medios.
            </p>
            
            <div className="contact-methods">
              {contactInfo.map((item, index) => (
                <a 
                  key={index}
                  href={item.link}
                  className="contact-method"
                  target={item.link.startsWith('http') ? '_blank' : '_self'}
                  rel={item.link.startsWith('http') ? 'noopener noreferrer' : ''}
                >
                  <div className="method-icon">{item.icon}</div>
                  <div className="method-info">
                    <span className="method-title">{item.title}</span>
                    <span className="method-value">{item.value}</span>
                  </div>
                </a>
              ))}
            </div>
            
            <div className="availability-status">
              <div className="status-indicator">
                <div className="status-dot"></div>
                <span className="status-text">Disponible para proyectos</span>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container fade-in-right">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder=" "
                />
                <label htmlFor="name" className="form-label">Nombre</label>
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder=" "
                />
                <label htmlFor="email" className="form-label">Email</label>
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder=" "
                />
                <label htmlFor="subject" className="form-label">Asunto</label>
              </div>
              
              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="form-textarea"
                  placeholder=" "
                  rows={5}
                />
                <label htmlFor="message" className="form-label">Mensaje</label>
              </div>
              
              <button 
                type="submit" 
                className={`btn btn-primary submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                {isSubmitting && <div className="loading-spinner"></div>}
              </button>
              
              {submitStatus === 'success' && (
                <div className="form-message success">
                  ¡Mensaje enviado exitosamente! Te responderé pronto.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="form-message error">
                  Hubo un error al enviar el mensaje. Inténtalo de nuevo.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
