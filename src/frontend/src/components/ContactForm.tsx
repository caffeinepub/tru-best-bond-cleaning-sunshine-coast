import { PropertyType, ServiceType } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { useState } from "react";

export function ContactForm() {
  const { actor } = useActor();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    propertyType: "",
    bedrooms: "",
    bathrooms: "",
    serviceType: "",
    date: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Save to backend
    if (actor) {
      try {
        await actor.submitQuoteRequest({
          customerName: form.name,
          email: form.email,
          phone: form.phone,
          propertyAddress: form.address,
          propertyType:
            (form.propertyType as PropertyType) || PropertyType.house,
          bedrooms: BigInt(form.bedrooms || "1"),
          bathrooms: BigInt(form.bathrooms || "1"),
          serviceType:
            (form.serviceType as ServiceType) || ServiceType.bondCleaning,
          preferredDate: form.date,
          message: form.message,
        });
      } catch {
        // Continue even if backend fails
      }
    }

    // Open email client
    const subject = encodeURIComponent(
      `Bond Cleaning Quote Request - ${form.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nProperty Address: ${form.address}\nProperty Type: ${form.propertyType}\nBedrooms: ${form.bedrooms}\nBathrooms: ${form.bathrooms}\nService Type: ${form.serviceType}\nPreferred Date: ${form.date}\nMessage: ${form.message}`,
    );
    const mailTo = atob("aHVtcHR5ZHVtcHR5Ym9uZGNsZWFuaW5nQGdtYWlsLmNvbQ==");
    window.location.href = `mailto:${mailTo}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="bg-green-50 border border-green-200 rounded-lg p-8 text-center"
        data-ocid="contact.success_state"
      >
        <div className="text-4xl mb-3">✅</div>
        <h3 className="font-display font-bold text-xl text-green-800 mb-2">
          Quote Request Sent!
        </h3>
        <p className="text-green-700">
          Your quote request is being sent via your email app! We'll get back to
          you within 2 hours.
        </p>
        <p className="text-green-600 mt-3 text-sm">
          Need urgent help? Call us on{" "}
          <a href="tel:0488841883" className="font-semibold underline">
            0488 841 883
          </a>{" "}
          or{" "}
          <a
            href="https://wa.me/61488841883"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            WhatsApp us
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            name="name"
            placeholder="Jane Smith"
            required
            value={form.name}
            onChange={handleChange}
            data-ocid="contact.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jane@example.com.au"
            required
            value={form.email}
            onChange={handleChange}
            data-ocid="contact.input"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="0400 000 000"
            required
            value={form.phone}
            onChange={handleChange}
            data-ocid="contact.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="address">Property Address *</Label>
          <Input
            id="address"
            name="address"
            placeholder="123 Beach Rd, Noosa, QLD"
            required
            value={form.address}
            onChange={handleChange}
            data-ocid="contact.input"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="propertyType">Property Type</Label>
          <Select
            onValueChange={(v) =>
              setForm((prev) => ({ ...prev, propertyType: v }))
            }
          >
            <SelectTrigger data-ocid="contact.select" id="propertyType">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="unit">Unit</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="bedrooms">Bedrooms</Label>
          <Select
            onValueChange={(v) => setForm((prev) => ({ ...prev, bedrooms: v }))}
          >
            <SelectTrigger data-ocid="contact.select" id="bedrooms">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Bedroom</SelectItem>
              <SelectItem value="2">2 Bedrooms</SelectItem>
              <SelectItem value="3">3 Bedrooms</SelectItem>
              <SelectItem value="4">4 Bedrooms</SelectItem>
              <SelectItem value="5">5+ Bedrooms</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="bathrooms">Bathrooms</Label>
          <Select
            onValueChange={(v) =>
              setForm((prev) => ({ ...prev, bathrooms: v }))
            }
          >
            <SelectTrigger data-ocid="contact.select" id="bathrooms">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Bathroom</SelectItem>
              <SelectItem value="2">2 Bathrooms</SelectItem>
              <SelectItem value="3">3 Bathrooms</SelectItem>
              <SelectItem value="4">4+ Bathrooms</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="serviceType">Service Type</Label>
          <Select
            onValueChange={(v) =>
              setForm((prev) => ({ ...prev, serviceType: v }))
            }
          >
            <SelectTrigger data-ocid="contact.select" id="serviceType">
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bondCleaning">Bond Cleaning</SelectItem>
              <SelectItem value="carpetCleaning">Carpet Cleaning</SelectItem>
              <SelectItem value="ovenCleaning">Oven Cleaning</SelectItem>
              <SelectItem value="windowCleaning">Window Cleaning</SelectItem>
              <SelectItem value="bathroomCleaning">
                Bathroom Cleaning
              </SelectItem>
              <SelectItem value="fullBondClean">
                Full Bond Clean (All Services)
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="date">Preferred Date</Label>
          <Input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            data-ocid="contact.input"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">Additional Notes</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Any special requests or notes about your property..."
          rows={4}
          value={form.message}
          onChange={handleChange}
          data-ocid="contact.textarea"
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full"
        data-ocid="contact.submit_button"
      >
        Get My Free Quote Now 🏠
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        Your information is safe with us. We respond within 2 hours during
        business hours.
      </p>
    </form>
  );
}
