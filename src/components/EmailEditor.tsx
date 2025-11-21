import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { EmailData } from "@/types/email";
import { emailTemplates } from "@/data/templates";

interface EmailEditorProps {
  onEmailChange: (email: EmailData) => void;
  email: EmailData;
}

export function EmailEditor({ onEmailChange, email }: EmailEditorProps) {
  const [toInput, setToInput] = useState("");
  const [ccInput, setCcInput] = useState("");
  const [bccInput, setBccInput] = useState("");

  const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onEmailChange({
      ...email,
      subject: e.target.value,
    });
  };

  const handleBodyChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onEmailChange({
      ...email,
      body: e.target.value,
      html: `<div style="font-family: Arial, sans-serif; white-space: pre-wrap;">${e.target.value}</div>`,
    });
  };

  const handleAddRecipient = useCallback(
    (type: "to" | "cc" | "bcc", input: string) => {
      const email_list = input
        .split(",")
        .map((e) => e.trim())
        .filter((e) => e);
      const fieldName = type;

      onEmailChange({
        ...email,
        [fieldName]: [...email[fieldName], ...email_list].filter(
          (v, i, a) => a.indexOf(v) === i
        ),
      });
    },
    [email, onEmailChange]
  );

  const handleRemoveRecipient = (type: "to" | "cc" | "bcc", index: number) => {
    const newList = email[type].filter((_, i) => i !== index);
    onEmailChange({
      ...email,
      [type]: newList,
    });
  };

  const handleTemplateSelect = (templateId: string) => {
    const template = emailTemplates.find((t) => t.id === templateId);
    if (template) {
      onEmailChange({
        ...email,
        subject: template.subject,
        body: template.body,
        html: template.html,
      });
    }
  };

  const renderRecipients = (type: "to" | "cc" | "bcc") => {
    return (
      <div className="space-y-2">
        <div className="flex gap-2">
          <Input
            placeholder={`Add ${type.toUpperCase()} recipient`}
            value={
              type === "to"
                ? toInput
                : type === "cc"
                  ? ccInput
                  : bccInput
            }
            onChange={(e) => {
              if (type === "to") setToInput(e.target.value);
              else if (type === "cc") setCcInput(e.target.value);
              else setBccInput(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const input =
                  type === "to"
                    ? toInput
                    : type === "cc"
                      ? ccInput
                      : bccInput;
                if (input.trim()) {
                  handleAddRecipient(type, input);
                  if (type === "to") setToInput("");
                  else if (type === "cc") setCcInput("");
                  else setBccInput("");
                }
              }
            }}
          />
          <Button
            onClick={() => {
              const input =
                type === "to"
                  ? toInput
                  : type === "cc"
                    ? ccInput
                    : bccInput;
              if (input.trim()) {
                handleAddRecipient(type, input);
                if (type === "to") setToInput("");
                else if (type === "cc") setCcInput("");
                else setBccInput("");
              }
            }}
            size="sm"
          >
            Add
          </Button>
        </div>
        {email[type].length > 0 && (
          <div className="flex flex-wrap gap-2">
            {email[type].map((recipient, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1 bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm"
              >
                {recipient}
                <button
                  onClick={() => handleRemoveRecipient(type, idx)}
                  className="ml-1 text-xs hover:opacity-70"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-card border-r flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Template Selection */}
        <div className="space-y-2">
          <Label htmlFor="template">Email Template</Label>
          <Select onValueChange={handleTemplateSelect}>
            <SelectTrigger id="template">
              <SelectValue placeholder="Select a template..." />
            </SelectTrigger>
            <SelectContent>
              {emailTemplates.map((template) => (
                <SelectItem key={template.id} value={template.id}>
                  {template.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* To Recipients */}
        <div className="space-y-2">
          <Label>To</Label>
          {renderRecipients("to")}
        </div>

        {/* CC Recipients */}
        <div className="space-y-2">
          <Label>CC</Label>
          {renderRecipients("cc")}
        </div>

        {/* BCC Recipients */}
        <div className="space-y-2">
          <Label>BCC</Label>
          {renderRecipients("bcc")}
        </div>

        {/* Subject */}
        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Input
            id="subject"
            placeholder="Email subject..."
            value={email.subject}
            onChange={handleSubjectChange}
          />
        </div>

        {/* Body */}
        <div className="space-y-2 flex-1">
          <Label htmlFor="body">Body</Label>
          <Textarea
            id="body"
            placeholder="Email body..."
            value={email.body}
            onChange={handleBodyChange}
            className="flex-1 resize-none"
            style={{ minHeight: "200px" }}
          />
        </div>
      </div>
    </div>
  );
}
