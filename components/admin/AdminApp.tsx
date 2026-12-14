"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { BloomMark } from "../Marks";
import { TRUST_CONTACT } from "@/lib/site";

type SectionKey = "banners" | "pillars" | "stats" | "faqs";
type AdminKey = SectionKey | "dashboard" | "contact";

type AdminItem = {
  id: string;
  img?: string;
  eyebrow?: string;
  title?: string;
  copy?: string;
  num?: string;
  sub?: string;
  desc?: string;
  color?: string;
  label?: string;
  value?: string;
  q?: string;
  a?: string;
};

type FieldDef = {
  key: keyof AdminItem & string;
  label: string;
  area?: boolean;
  options?: string[];
};

const sectionMeta: Record<
  SectionKey,
  { title: string; noun: string; blurb: string; hasImage: boolean; required: string }
> = {
  banners: {
    title: "Hero banners",
    noun: "banner",
    blurb: "The three slides at the top of the home page. Only the images swipe.",
    hasImage: true,
    required: "title",
  },
  pillars: {
    title: "Pillars",
    noun: "pillar",
    blurb: "The six programme cards in the pillars section.",
    hasImage: true,
    required: "title",
  },
  stats: {
    title: "Impact numbers",
    noun: "number",
    blurb: "The four counters in the transparent progress band.",
    hasImage: false,
    required: "label",
  },
  faqs: {
    title: "FAQs",
    noun: "question",
    blurb: "Questions and answers shown on the home page.",
    hasImage: false,
    required: "q",
  },
};

const fieldConfig: Record<SectionKey, FieldDef[]> = {
  banners: [
    { key: "eyebrow", label: "Small label" },
    { key: "title", label: "Heading", area: true },
    { key: "copy", label: "Description", area: true },
  ],
  pillars: [
    { key: "title", label: "Pillar name" },
    { key: "num", label: "Number" },
    { key: "sub", label: "Short line" },
    { key: "desc", label: "Description", area: true },
    {
      key: "color",
      label: "Colour",
      options: ["blue", "yellow", "green", "pink", "navy", "sky"],
    },
  ],
  stats: [
    { key: "label", label: "Label" },
    { key: "value", label: "Value" },
    { key: "desc", label: "Description", area: true },
  ],
  faqs: [
    { key: "q", label: "Question", area: true },
    { key: "a", label: "Answer", area: true },
  ],
};

const initialItems: Record<SectionKey, AdminItem[]> = {
  banners: [
    {
      id: "banner-1",
      img: "/images/hero.jpg",
      eyebrow: "Anugrah Mahima Ministry Trust",
      title: "Every child deserves the basics of life.",
      copy: "Food, shelter, clothes, health, education and safety for children born in India after 2010.",
    },
    {
      id: "banner-2",
      img: "/images/education.jpg",
      eyebrow: "Education",
      title: "A classroom that opens every door.",
      copy: "Study rooms, books, uniforms and RTE support so that learning never stops.",
    },
    {
      id: "banner-3",
      img: "/images/girls.jpg",
      eyebrow: "Safety and care",
      title: "Every childhood should feel safe.",
      copy: "Help desks, guardian consent and protection systems that put the child first.",
    },
  ],
  pillars: [
    {
      id: "pillar-1",
      num: "01",
      title: "Food",
      sub: "Nourish Every Child",
      desc: "Top-up school meals and ensure weekend nutrition kits for vulnerable families.",
      color: "blue",
      img: "/images/food.jpg",
    },
    {
      id: "pillar-2",
      num: "02",
      title: "Shelter",
      sub: "Build Safe Homes",
      desc: "Fund home repairs so children sleep safely under a secure roof.",
      color: "yellow",
      img: "/images/shelter.jpg",
    },
    {
      id: "pillar-3",
      num: "03",
      title: "Clothes",
      sub: "Dress With Dignity",
      desc: "Provide seasonal kits, uniforms, footwear, and weather protection with dignity.",
      color: "green",
      img: "/images/clothes.jpg",
    },
    {
      id: "pillar-4",
      num: "04",
      title: "Health",
      sub: "Heal With Care",
      desc: "Fund school screenings, referrals, and follow-up care.",
      color: "pink",
      img: "/images/health.jpg",
    },
    {
      id: "pillar-5",
      num: "05",
      title: "Education",
      sub: "Learn Without Limits",
      desc: "Power study rooms, books, and RTE access for uninterrupted learning.",
      color: "navy",
      img: "/images/education.jpg",
    },
    {
      id: "pillar-6",
      num: "06",
      title: "Safety",
      sub: "Protect Every Child",
      desc: "Strengthen help desks and POCSO SOPs, route cases to 1098/112 when needed.",
      color: "sky",
      img: "/images/safety.jpg",
    },
  ],
  stats: [
    {
      id: "stat-1",
      label: "Support",
      value: "9000",
      desc: "Children across districts for education.",
    },
    {
      id: "stat-2",
      label: "Complete",
      value: "12000",
      desc: "Health Screenings with referral follow-ups.",
    },
    {
      id: "stat-3",
      label: "Serve",
      value: "1.5 M",
      desc: "Nutritious Meals, including pilot breakfasts and fruit additions.",
    },
    {
      id: "stat-4",
      label: "Assist",
      value: "500",
      desc: "Families with legal protection and FIRs in 72 hours.",
    },
  ],
  faqs: [
    {
      id: "faq-1",
      q: "Where does my donation go?",
      a: "Every donation is assigned to one of the six pillars and to a district team that delivers it.",
    },
    {
      id: "faq-2",
      q: "How do you ensure transparency?",
      a: "Each project follows the Donate, Deliver, Verify and Report loop, and is audited every quarter.",
    },
    {
      id: "faq-3",
      q: "Is my donation eligible for tax benefits?",
      a: "Donations to the EBG Foundation are eligible under the rules for registered charitable trusts.",
    },
    {
      id: "faq-4",
      q: "Can I choose a specific district or pillar?",
      a: "Yes. You can direct support to any pillar and to the districts where it is needed most.",
    },
    {
      id: "faq-5",
      q: "What is your safeguarding policy?",
      a: "Every volunteer completes a background check, and guardian consent is required for every child.",
    },
    {
      id: "faq-6",
      q: "Can I volunteer or partner with the program?",
      a: "Yes. Send a message through the contact form and our team will reply within 3 days.",
    },
  ],
};

const navItems: { key: AdminKey; label: string }[] = [
  { key: "dashboard", label: "Dashboard" },
  { key: "banners", label: "Hero banners" },
  { key: "pillars", label: "Pillars" },
  { key: "stats", label: "Impact numbers" },
  { key: "faqs", label: "FAQs" },
  { key: "contact", label: "Contact details" },
];

export default function AdminApp() {
  const [active, setActive] = useState<AdminKey>("dashboard");
  const [items, setItems] = useState(initialItems);
  const [editor, setEditor] = useState<{ key: SectionKey; id: string | null } | null>(null);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [image, setImage] = useState("");
  const [imageName, setImageName] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [error, setError] = useState("");
  const [pendingDelete, setPendingDelete] = useState<{ key: SectionKey; id: string } | null>(null);
  const [contact, setContact] = useState({
    director: TRUST_CONTACT.director,
    email: TRUST_CONTACT.email,
    phone: TRUST_CONTACT.phones.join(", "),
    address: TRUST_CONTACT.address,
    pan: TRUST_CONTACT.pan,
  });
  const [contactSaved, setContactSaved] = useState(false);

  const openCreate = (key: SectionKey) => {
    const next: Record<string, string> = {};
    fieldConfig[key].forEach((field) => {
      next[field.key] = field.options ? field.options[0] : "";
    });
    if (key === "pillars") {
      next.num = String(items.pillars.length + 1).padStart(2, "0");
    }
    setDraft(next);
    setImage("");
    setImageName("");
    setUploadError("");
    setError("");
    setEditor({ key, id: null });
  };

  const openEdit = (key: SectionKey, item: AdminItem) => {
    const next: Record<string, string> = {};
    fieldConfig[key].forEach((field) => {
      next[field.key] = String(item[field.key] ?? "");
    });
    setDraft(next);
    setImage(item.img ?? "");
    setImageName("");
    setUploadError("");
    setError("");
    setEditor({ key, id: item.id });
  };

  const pickImage = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("Choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image must be 5 MB or less.");
      return;
    }
    setUploadError("");
    setImage(URL.createObjectURL(file));
    setImageName(file.name);
  };

  const save = () => {
    if (!editor) return;
    const meta = sectionMeta[editor.key];
    if (!draft[meta.required]?.trim()) {
      setError("Please fill the first field.");
      return;
    }

    const next: AdminItem = { id: editor.id ?? `${editor.key}-${Date.now()}` };
    fieldConfig[editor.key].forEach((field) => {
      next[field.key] = draft[field.key] ?? "";
    });
    if (meta.hasImage) {
      next.img = image || (editor.key === "banners" ? "/images/hero.jpg" : "/images/food.jpg");
    }

    setItems((prev) => {
      const list = prev[editor.key];
      return {
        ...prev,
        [editor.key]: editor.id
          ? list.map((item) => (item.id === editor.id ? { ...item, ...next } : item))
          : [...list, next],
      };
    });
    setEditor(null);
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    setItems((prev) => ({
      ...prev,
      [pendingDelete.key]: prev[pendingDelete.key].filter(
        (item) => item.id !== pendingDelete.id
      ),
    }));
    setPendingDelete(null);
  };

  const saveContact = () => {
    setContactSaved(true);
    window.setTimeout(() => setContactSaved(false), 2500);
  };

  const title =
    active === "dashboard"
      ? "Dashboard"
      : active === "contact"
      ? "Contact details"
      : sectionMeta[active].title;

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <BloomMark className="admin-brand-mark" />
          <div>
            <strong>Anugrah Mahima</strong>
            <span>Ministry Trust</span>
          </div>
        </div>

        <p className="admin-side-label">Content manager</p>

        <nav className="admin-nav" aria-label="Admin sections">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={active === item.key ? "admin-nav-item active" : "admin-nav-item"}
              onClick={() => setActive(item.key)}
            >
              <span>{item.label}</span>
              {item.key !== "dashboard" && item.key !== "contact" && (
                <em>{items[item.key].length}</em>
              )}
            </button>
          ))}
        </nav>

        <div className="admin-side-foot">
          <a href="/" className="admin-side-link">
            ← Back to website
          </a>
          <p>Demo mode · no database</p>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-crumb">Content manager</p>
            <h1 className="admin-title">{title}</h1>
          </div>
          <div className="admin-top-actions">
            <a href="/" className="admin-btn ghost">
              View website ↗
            </a>
            <span className="admin-avatar" aria-hidden="true">
              AM
            </span>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-demo">
            <span aria-hidden="true">●</span>
            <p>
              Demo mode: changes stay in this tab and reset when you reload. No
              database is connected yet.
            </p>
          </div>

          {active === "dashboard" && (
            <>
              <div className="admin-cards">
                {(Object.keys(sectionMeta) as SectionKey[]).map((key) => (
                  <article className="admin-card" key={key}>
                    <p className="admin-card-label">{sectionMeta[key].title}</p>
                    <p className="admin-count">{items[key].length}</p>
                    <p className="admin-card-blurb">{sectionMeta[key].blurb}</p>
                    <button
                      type="button"
                      className="admin-btn ghost sm"
                      onClick={() => setActive(key)}
                    >
                      Manage →
                    </button>
                  </article>
                ))}

                <article className="admin-card">
                  <p className="admin-card-label">Contact details</p>
                  <p className="admin-count">3</p>
                  <p className="admin-card-blurb">
                    Email, phone and office address in the footer.
                  </p>
                  <button
                    type="button"
                    className="admin-btn ghost sm"
                    onClick={() => setActive("contact")}
                  >
                    Manage →
                  </button>
                </article>

                <article className="admin-card admin-card-note">
                  <p className="admin-card-label">Ready to publish</p>
                  <p className="admin-card-blurb">
                    Manage each section on the left. You can add, edit and delete
                    items, and upload a new image for any banner or pillar.
                  </p>
                  <button
                    type="button"
                    className="admin-btn primary sm"
                    onClick={() => setActive("banners")}
                  >
                    Edit banners
                  </button>
                </article>
              </div>

              <div className="admin-panel">
                <h2>How this works</h2>
                <ol className="admin-steps">
                  <li>
                    <strong>Pick a section.</strong> Each section has its own
                    list of items.
                  </li>
                  <li>
                    <strong>Add or edit.</strong> Change the text, number and
                    colour, or upload a new image.
                  </li>
                  <li>
                    <strong>Delete safely.</strong> You get a confirmation step
                    before an item is removed.
                  </li>
                  <li>
                    <strong>Connect a database later.</strong> These controls are
                    ready for a real backend.
                  </li>
                </ol>
              </div>
            </>
          )}

          {active !== "dashboard" && active !== "contact" && (
            <>
              <div className="admin-pane-head">
                <div>
                  <h2>{sectionMeta[active].title}</h2>
                  <p>{sectionMeta[active].blurb}</p>
                </div>
                <button
                  type="button"
                  className="admin-btn primary"
                  onClick={() => openCreate(active)}
                >
                  + Add {sectionMeta[active].noun}
                </button>
              </div>

              <div className="admin-list">
                {items[active].length === 0 && (
                  <div className="admin-empty">
                    Nothing here yet. Add your first item.
                  </div>
                )}

                {items[active].map((item) => {
                  const heading =
                    active === "stats"
                      ? `${item.value ?? ""} — ${item.label ?? ""}`
                      : item.title ?? item.q ?? "";
                  const body =
                    active === "faqs"
                      ? item.a
                      : active === "stats"
                      ? item.desc
                      : item.copy ?? item.desc ?? item.sub ?? "";
                  const tag =
                    active === "banners"
                      ? item.eyebrow
                      : active === "pillars"
                      ? `${item.num ?? ""} · ${item.color ?? ""}`
                      : "";

                  return (
                    <article className="admin-row" key={item.id}>
                      {sectionMeta[active].hasImage &&
                        (item.img ? (
                          <img className="admin-thumb" src={item.img} alt="" />
                        ) : (
                          <div className="admin-thumb admin-thumb-empty" />
                        ))}

                      <div className="admin-row-text">
                        <h3>{heading}</h3>
                        <p>{body}</p>
                        {tag && <span className="admin-tag">{tag}</span>}
                      </div>

                      <div className="admin-row-actions">
                        <button
                          type="button"
                          className="admin-btn ghost sm"
                          onClick={() => openEdit(active, item)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="admin-btn danger sm"
                          onClick={() => setPendingDelete({ key: active, id: item.id })}
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}

          {active === "contact" && (
            <div className="admin-panel">
              <h2>Contact details</h2>
              <p className="admin-panel-sub">
                These details appear in the footer and the contact card.
              </p>

              <div className="admin-fields">
                <label className="admin-field admin-field-wide">
                  <span>Director name</span>
                  <input
                    value={contact.director}
                    onChange={(event) =>
                      setContact({ ...contact, director: event.target.value })
                    }
                  />
                </label>
                <label className="admin-field admin-field-wide">
                  <span>Email address</span>
                  <input
                    value={contact.email}
                    onChange={(event) =>
                      setContact({ ...contact, email: event.target.value })
                    }
                  />
                </label>
                <label className="admin-field admin-field-wide">
                  <span>Phone number</span>
                  <input
                    value={contact.phone}
                    onChange={(event) =>
                      setContact({ ...contact, phone: event.target.value })
                    }
                  />
                </label>
                <label className="admin-field admin-field-wide">
                  <span>PAN number</span>
                  <input
                    value={contact.pan}
                    onChange={(event) =>
                      setContact({ ...contact, pan: event.target.value })
                    }
                  />
                </label>
                <label className="admin-field admin-field-wide">
                  <span>Office address</span>
                  <textarea
                    rows={3}
                    value={contact.address}
                    onChange={(event) =>
                      setContact({ ...contact, address: event.target.value })
                    }
                  />
                </label>
              </div>

              <div className="admin-panel-foot">
                <button type="button" className="admin-btn primary" onClick={saveContact}>
                  Save details
                </button>
                {contactSaved && <span className="admin-saved">Saved for this session</span>}
              </div>
            </div>
          )}
        </div>
      </div>

      {editor && (
        <div
          className="admin-overlay"
          role="presentation"
          onClick={() => setEditor(null)}
        >
          <div
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="editor-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-head">
              <div>
                <p className="admin-crumb">
                  {editor.id ? "Edit item" : "New item"}
                </p>
                <h3 id="editor-title">
                  {editor.id ? "Edit" : "Add"} {sectionMeta[editor.key].noun}
                </h3>
              </div>
              <button
                type="button"
                className="gate-close"
                aria-label="Close editor"
                onClick={() => setEditor(null)}
              >
                ×
              </button>
            </div>

            <div className="admin-fields">
              {fieldConfig[editor.key].map((field) => (
                <label
                  key={field.key}
                  className={
                    field.area ? "admin-field admin-field-wide" : "admin-field"
                  }
                >
                  <span>{field.label}</span>
                  {field.options ? (
                    <select
                      value={draft[field.key] ?? field.options[0]}
                      onChange={(event) =>
                        setDraft({ ...draft, [field.key]: event.target.value })
                      }
                    >
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : field.area ? (
                    <textarea
                      rows={3}
                      value={draft[field.key] ?? ""}
                      onChange={(event) =>
                        setDraft({ ...draft, [field.key]: event.target.value })
                      }
                    />
                  ) : (
                    <input
                      value={draft[field.key] ?? ""}
                      onChange={(event) =>
                        setDraft({ ...draft, [field.key]: event.target.value })
                      }
                    />
                  )}
                </label>
              ))}
            </div>

            {sectionMeta[editor.key].hasImage && (
              <div className="admin-field admin-field-wide">
                <span>Image</span>
                <label
                  className="upload-box"
                  htmlFor="admin-upload"
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    pickImage(event.dataTransfer.files?.[0]);
                  }}
                >
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="3" />
                    <circle cx="8.5" cy="9.5" r="1.6" />
                    <path d="M21 16l-5-5-9 9" />
                  </svg>
                  <strong>Click to upload or drag and drop</strong>
                  <em>PNG or JPG, up to 5 MB</em>
                </label>
                <input
                  id="admin-upload"
                  className="admin-file"
                  type="file"
                  accept="image/*"
                  onChange={(event) => pickImage(event.target.files?.[0])}
                />

                {image && (
                  <div className="upload-preview">
                    <img src={image} alt="Selected preview" />
                    <div>
                      <p>{imageName || "Current image"}</p>
                      <button
                        type="button"
                        className="admin-btn danger sm"
                        onClick={() => {
                          setImage("");
                          setImageName("");
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
                {uploadError && <p className="gate-error">{uploadError}</p>}
              </div>
            )}

            {error && <p className="gate-error">{error}</p>}

            <div className="admin-modal-foot">
              <button
                type="button"
                className="admin-btn ghost"
                onClick={() => setEditor(null)}
              >
                Cancel
              </button>
              <button type="button" className="admin-btn primary" onClick={save}>
                {editor.id ? "Save changes" : "Add item"}
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingDelete && (
        <div
          className="admin-overlay"
          role="presentation"
          onClick={() => setPendingDelete(null)}
        >
          <div
            className="admin-modal admin-modal-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id="delete-title">Delete this item?</h3>
            <p className="admin-modal-text">
              It will be removed from the list in this demo. You cannot undo this
              action.
            </p>
            <div className="admin-modal-foot">
              <button
                type="button"
                className="admin-btn ghost"
                onClick={() => setPendingDelete(null)}
              >
                Cancel
              </button>
              <button type="button" className="admin-btn danger" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
