import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding" aria-label="Contact">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-widest mb-2">GET IN TOUCH</p>
          <h2 className="text-4xl md:text-5xl font-heading text-foreground">CONTACT US</h2>
        </motion.div>

        <div className="flex flex-col sm:flex-row  gap-12 max-w-5xl">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="space-y-6 flex-1"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="font-body text-sm text-muted-foreground">
                  First Name
                </Label>
                <Input id="firstName" placeholder="John" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="font-body text-sm text-muted-foreground">
                  Last Name
                </Label>
                <Input id="lastName" placeholder="Doe" className="bg-secondary border-border" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-body text-sm text-muted-foreground">
                Email
              </Label>
              <Input id="email" type="email" placeholder="john@example.com" className="bg-secondary border-border" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="font-body text-sm text-muted-foreground">
                Message
              </Label>
              <Textarea
                id="message"
                placeholder="Tell us about your fitness goals..."
                rows={5}
                className="bg-secondary border-border resize-none"
              />
            </div>
            <Button className="font-heading tracking-wider w-full sm:w-auto" aria-label="Send message">
              SEND MESSAGE
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-heading text-foreground text-lg">LOCATION</h4>
                <p className="text-muted-foreground font-body text-sm">
                  123 Industrial Blvd, Factory District
                  <br />
                  New York, NY 10001
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-primary mt-1 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-heading text-foreground text-lg">PHONE</h4>
                <p className="text-muted-foreground font-body text-sm">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="text-primary mt-1 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-heading text-foreground text-lg">EMAIL</h4>
                <p className="text-muted-foreground font-body text-sm">info@thefitfactory.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

