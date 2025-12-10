'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Ready to Get Started?',
  subtitle: 'Contact us today for a free consultation',
  description:
    'Our experienced real estate professionals are here to help you find your dream property or sell your current home at the best market value.',
  formTitle: 'Send us a Message',
  namePlaceholder: 'Your Full Name',
  emailPlaceholder: 'your.email@example.com',
  phonePlaceholder: '+1 (555) 123-4567',
  messagePlaceholder: 'Tell us about your real estate needs...',
  submitText: 'Send Message',
  contactInfo: [
    {
      icon: 'MapPin',
      label: 'Visit Our Office',
      value: '123 Real Estate Blvd, Suite 100, Downtown City, ST 12345',
    },
    {
      icon: 'Phone',
      label: 'Call Us Today',
      value: '+1 (555) 123-REAL',
    },
    {
      icon: 'Mail',
      label: 'Email Us',
      value: 'info@dreamhomerealty.com',
    },
  ],
  officeHours: [
    'Monday - Friday: 9:00 AM - 7:00 PM',
    'Saturday: 10:00 AM - 5:00 PM',
    'Sunday: 12:00 PM - 4:00 PM',
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin':
        return <MapPin className="h-5 w-5" />;
      case 'Phone':
        return <Phone className="h-5 w-5" />;
      case 'Mail':
        return <Mail className="h-5 w-5" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6">
                <span data-editable="formTitle">{config.formTitle}</span>
              </h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="693961d402a4fb52c33729b2"
              >
                <div>
                  <Input
                    type="text"
                    placeholder={config.namePlaceholder}
                    value={formData.name}
                    onChange={e => handleInputChange('name', e.target.value)}
                    className="bg-background text-foreground border-border"
                    required
                    data-editable="namePlaceholder"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    type="email"
                    placeholder={config.emailPlaceholder}
                    value={formData.email}
                    onChange={e => handleInputChange('email', e.target.value)}
                    className="bg-background text-foreground border-border"
                    required
                    data-editable="emailPlaceholder"
                  />
                  <Input
                    type="tel"
                    placeholder={config.phonePlaceholder}
                    value={formData.phone}
                    onChange={e => handleInputChange('phone', e.target.value)}
                    className="bg-background text-foreground border-border"
                    data-editable="phonePlaceholder"
                  />
                </div>

                <div>
                  <Textarea
                    placeholder={config.messagePlaceholder}
                    value={formData.message}
                    onChange={e => handleInputChange('message', e.target.value)}
                    className="bg-background text-foreground border-border min-h-32"
                    required
                    data-editable="messagePlaceholder"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <Send className="h-4 w-4 mr-2" />
                  <span data-editable="submitText">
                    {isSubmitting ? 'Sending...' : config.submitText}
                  </span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6">
              {config.contactInfo.map((info, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    {getIcon(info.icon)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      <span data-editable={`contactInfo[${idx}].label`}>{info.label}</span>
                    </h4>
                    <p className="text-muted-foreground">
                      <span data-editable={`contactInfo[${idx}].value`}>{info.value}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Office Hours */}
            <Card className="bg-muted text-muted-foreground">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-accent text-accent-foreground p-2 rounded-lg">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold text-lg text-foreground">Office Hours</h4>
                </div>
                <div className="space-y-2">
                  {config.officeHours.map((hours, idx) => (
                    <p key={idx} className="text-sm">
                      <span data-editable={`officeHours[${idx}]`}>{hours}</span>
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
