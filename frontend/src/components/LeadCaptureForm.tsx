import { useState } from 'react';
import { useSubmitLead, useHasLead } from '@/hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, Phone, Mail, User, Star, Loader2 } from 'lucide-react';

export default function LeadCaptureForm() {
  const { mutateAsync: submitLead, isPending } = useSubmitLead();
  const { data: hasLead } = useHasLead();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[+\d\s\-()]{7,15}$/.test(phone.trim())) newErrors.phone = 'Enter a valid phone number';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) newErrors.email = 'Enter a valid email address';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    try {
      await submitLead({ name: name.trim(), phone: phone.trim(), email: email.trim() });
      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes('already exists')) {
        setSubmitError('You have already submitted your details. Our team will contact you soon!');
      } else {
        setSubmitError('Something went wrong. Please try again.');
      }
    }
  };

  if (submitted || hasLead) {
    return (
      <Card className="border-primary/30 card-glow">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
            Thank You! 🙏
          </h3>
          <p className="text-muted-foreground">
            Our Vastu expert will contact you within 24 hours for a personalized consultation.
          </p>
          <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-primary font-medium">
              ✨ You'll receive a detailed Vastu & Investment Review report via email.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-primary/30 card-glow overflow-hidden">
      {/* Decorative top bar */}
      <div className="h-1.5 gold-gradient" />

      <CardHeader className="pb-4 pt-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center flex-shrink-0">
            <Star className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="font-serif text-xl text-foreground">
              Want a Professional Vastu & Investment Review?
            </CardTitle>
          </div>
        </div>
        <CardDescription className="text-sm leading-relaxed">
          Get a detailed consultation from our certified Vastu experts. We'll analyse your property
          in depth and provide a comprehensive investment recommendation report — completely free.
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-6">
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="lead-name" className="font-medium text-foreground flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-primary" />
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lead-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => { const n = { ...prev }; delete n.name; return n; });
              }}
              className={errors.name ? 'border-destructive' : ''}
            />
            {errors.name && <p className="text-destructive text-xs">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <Label htmlFor="lead-phone" className="font-medium text-foreground flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-primary" />
              Phone Number <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lead-phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors((prev) => { const n = { ...prev }; delete n.phone; return n; });
              }}
              className={errors.phone ? 'border-destructive' : ''}
            />
            {errors.phone && <p className="text-destructive text-xs">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="lead-email" className="font-medium text-foreground flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-primary" />
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lead-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => { const n = { ...prev }; delete n.email; return n; });
              }}
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
          </div>

          {submitError && (
            <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <p className="text-destructive text-sm">{submitError}</p>
            </div>
          )}

          <Button
            type="submit"
            disabled={isPending}
            className="w-full gold-gradient text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-all border-0 disabled:opacity-60"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Star className="w-4 h-4 mr-2" />
                Get Free Expert Review
              </>
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            🔒 Your information is secure and will never be shared with third parties.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
