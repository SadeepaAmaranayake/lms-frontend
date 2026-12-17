import { useState } from "react";
import FormField from "../components/FormField";
import PageHeader from "../components/PageHeader";
import { Meta, Section } from "../components/editorial";

export default function Settings() {
  const [saved, setSaved] = useState(false);

  function handleSave(event) {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        description="Update the sample teacher profile and class defaults."
      />

      <form onSubmit={handleSave}>
        <Section index="01" label="Teacher profile">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            <FormField label="Teacher name" defaultValue="Nimal Perera" className="sm:col-span-2" />
            <FormField label="Contact number" defaultValue="077 000 0000" />
            <FormField label="Subject" defaultValue="Your subject" />
          </div>
        </Section>

        <Section index="02" label="Class defaults">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            <FormField label="Default monthly fee" defaultValue="LKR 2,000" />
          </div>
          <div className="mt-16 flex items-center gap-6">
            <button type="submit" className="btn">Save changes</button>
            {saved && <Meta className="fade-rise text-foreground">Saved temporarily</Meta>}
          </div>
        </Section>
      </form>
    </div>
  );
}
