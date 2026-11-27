"use client";

import { useEffect, useState } from "react";
import { HelpCircle, Plus, Edit2, Trash2, X } from "lucide-react";

interface FAQItem {
  id: string;
  questionEn: string;
  questionAr: string;
  answerEn: string;
  answerAr: string;
  category: string;
  order: number;
  isActive: boolean;
}

export default function FAQsManagerPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FAQItem | null>(null);

  // Form
  const [questionEn, setQuestionEn] = useState("");
  const [questionAr, setQuestionAr] = useState("");
  const [answerEn, setAnswerEn] = useState("");
  const [answerAr, setAnswerAr] = useState("");
  const [category, setCategory] = useState("General");
  const [order, setOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchFaqs = async () => {
    try {
      const res = await fetch("/api/faqs");
      const data = await res.json();
      if (data.success && data.faqs) {
        setFaqs(data.faqs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const openCreateModal = () => {
    setEditingFaq(null);
    setQuestionEn("");
    setQuestionAr("");
    setAnswerEn("");
    setAnswerAr("");
    setCategory("General");
    setOrder(faqs.length + 1);
    setIsActive(true);
    setShowModal(true);
  };

  const openEditModal = (faq: FAQItem) => {
    setEditingFaq(faq);
    setQuestionEn(faq.questionEn);
    setQuestionAr(faq.questionAr);
    setAnswerEn(faq.answerEn);
    setAnswerAr(faq.answerAr);
    setCategory(faq.category);
    setOrder(faq.order);
    setIsActive(faq.isActive);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      id: editingFaq?.id,
      questionEn,
      questionAr,
      answerEn,
      answerAr,
      category,
      order: Number(order),
      isActive,
    };

    try {
      const method = editingFaq ? "PUT" : "POST";
      const res = await fetch("/api/faqs", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        fetchFaqs();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      const res = await fetch(`/api/faqs?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setFaqs((prev) => prev.filter((f) => f.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase text-light">
            FAQ <span className="font-serif italic text-gold font-normal">Manager</span>
          </h1>
          <p className="text-xs text-muted mt-1">
            Add and customize bilingual answers to common client questions.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New FAQ</span>
        </button>
      </div>

      {/* FAQs List */}
      {loading ? (
        <div className="py-16 text-center text-xs text-muted">Loading FAQs…</div>
      ) : faqs.length === 0 ? (
        <div className="py-16 text-center text-xs text-muted glass p-10 rounded-2xl">
          No FAQs configured yet. Click above to add your first question!
        </div>
      ) : (
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="glass p-5 rounded-2xl border border-white/10 hover:border-gold/30 transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/5 text-gold border border-gold/20">
                      0{faq.order}
                    </span>
                    <h3 className="text-sm font-bold text-light">{faq.questionEn}</h3>
                  </div>
                  <h4 className="text-xs font-semibold text-gold pl-7">{faq.questionAr}</h4>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => openEditModal(faq)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-light"
                    title="Edit FAQ"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(faq.id)}
                    className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                    title="Delete FAQ"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-xs text-muted leading-relaxed border-t border-white/5 pt-3 pl-7">
                <p className="mb-2">{faq.answerEn}</p>
                <p className="text-gold/80">{faq.answerAr}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="glass-gold p-6 sm:p-8 rounded-3xl max-w-xl w-full my-8 relative shadow-2xl animate-fadeIn">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-gold text-white hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black uppercase text-light mb-1">
              {editingFaq ? "Edit FAQ" : "Add New FAQ"}
            </h3>
            <p className="text-xs text-muted mb-6">
              Enter the question and answer in both English and Arabic.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Question (EN) *</label>
                <input
                  type="text"
                  required
                  value={questionEn}
                  onChange={(e) => setQuestionEn(e.target.value)}
                  placeholder="e.g. What is GYR Studio's turnaround time?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Question (AR) *</label>
                <input
                  type="text"
                  required
                  value={questionAr}
                  onChange={(e) => setQuestionAr(e.target.value)}
                  placeholder="مثال: كم يستغرق إنتاج وتسليم الحملة الإعلانية؟"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Answer (EN) *</label>
                <textarea
                  rows={3}
                  required
                  value={answerEn}
                  onChange={(e) => setAnswerEn(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Answer (AR) *</label>
                <textarea
                  rows={3}
                  required
                  value={answerAr}
                  onChange={(e) => setAnswerAr(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-xs font-medium text-muted cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="rounded accent-gold w-4 h-4"
                    />
                    <span>Active</span>
                  </label>

                  <div className="flex items-center gap-2 text-xs font-medium text-muted ml-4">
                    <span>Order:</span>
                    <input
                      type="number"
                      value={order}
                      onChange={(e) => setOrder(Number(e.target.value))}
                      className="w-16 px-2 py-1 rounded-lg bg-black/50 border border-white/10 text-center text-xs text-light"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn-gold px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {saving ? "Saving…" : "Save FAQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
