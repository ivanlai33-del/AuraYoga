
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MEMBERSHIP_PLANS, CONTACT_INFO } from '../../constants';
import { ChevronLeft, Check, Mail, User, Activity, Calendar, AlertCircle } from 'lucide-react';

const MembershipPurchase: React.FC = () => {
    const { planId } = useParams();
    const navigate = useNavigate();
    const plan = MEMBERSHIP_PLANS.find(p => p.id === planId);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        age: '',
        experience: 'beginner',
        condition: [] as string[],
        pregnantWeeks: '',
        injuryDetails: '',
        notes: ''
    });

    if (!plan) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-8">
                <p className="text-primary-900/30 font-cinzel tracking-widest uppercase">Plan not found</p>
                <button onClick={() => navigate('/microsite/classes')} className="px-10 py-4 rounded-full border border-primary-900 text-primary-900 text-[10px] font-bold tracking-widest uppercase hover:bg-primary-900 hover:text-white transition-all">
                    Return to Sanctuary
                </button>
            </div>
        );
    }

    const handleConditionChange = (value: string) => {
        setFormData(prev => {
            if (value === 'none') return { ...prev, condition: ['none'], pregnantWeeks: '', injuryDetails: '' };
            const newConditions = prev.condition.includes('none')
                ? [value]
                : prev.condition.includes(value)
                    ? prev.condition.filter(c => c !== value)
                    : [...prev.condition, value];
            return { ...prev, condition: newConditions };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const conditionText = formData.condition.map(c => {
            if (c === 'pregnant') return `Pregnant (${formData.pregnantWeeks} weeks)`;
            if (c === 'injury') return `Injury (${formData.injuryDetails})`;
            if (c === 'surgery') return `Recent Surgery`;
            if (c === 'postpartum') return `Postpartum`;
            if (c === 'none') return `No special condition`;
            return c;
        }).join(', ');

        const experienceText =
            formData.experience === 'beginner' ? 'Beginner (0-6m)' :
                formData.experience === 'intermediate' ? 'Regular (6m-2y)' : 'Advanced (2y+)';

        const subject = encodeURIComponent(`[Sanctuary Application] ${plan.name} - ${formData.name}`);
        const body = encodeURIComponent(
            `Dear Lanny,\n\nI am applying for the "${plan.name}" membership (NT$ ${plan.price}).\n\n` +
            `Application Details:\n` +
            `--------------------------------\n` +
            `Name: ${formData.name}\n` +
            `Phone: ${formData.phone}\n` +
            `Age: ${formData.age}\n\n` +
            `【PRACTICE EXPERIENCE】\n${experienceText}\n\n` +
            `【PHYSICAL CONDITION】\n${conditionText || 'None'}\n` +
            `${formData.notes ? `\n【NOTES】\n${formData.notes}\n` : ''}` +
            `--------------------------------\n\n` +
            `Please provide payment details. Namaste.`
        );
        window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    };

    return (
        <div className="max-w-4xl mx-auto px-8 py-20 pb-32 animate-fade-in">
            <button
                onClick={() => navigate('/microsite/classes')}
                className="flex items-center gap-4 text-primary-900/40 hover:text-primary-900 mb-12 transition-all group"
            >
                <div className="w-10 h-10 rounded-full border border-accent-gold/10 flex items-center justify-center group-hover:border-primary-900">
                    <ChevronLeft size={16} strokeWidth={1.5} className="group-hover:-translate-x-1 transition-transform" />
                </div>
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase">Return to Plans</span>
            </button>

            <div className="bg-white/80 backdrop-blur-xl rounded-[4rem] shadow-2xl border-silk overflow-hidden animate-fade-in-up">
                <div className="h-2 w-full bg-accent-gold/30"></div>
                <div className="p-12 md:p-16">
                    <div className="text-center mb-16 space-y-6">
                        <div className="text-accent-gold font-bold text-[10px] tracking-[0.5em] uppercase">Membership Application</div>
                        <h1 className="text-4xl font-cinzel font-bold text-primary-900 uppercase tracking-tight">{plan.name}</h1>
                        <p className="text-lg font-light text-primary-900/40 italic leading-relaxed max-w-md mx-auto">"{plan.description}"</p>
                        <div className="flex flex-col items-center pt-8 border-t border-accent-gold/10">
                            <span className="text-5xl font-cinzel font-bold text-primary-900 tracking-tighter">NT$ {plan.price.toLocaleString()}</span>
                            <span className="text-[10px] font-bold tracking-[0.3em] text-primary-900/20 uppercase mt-2">Investment for {plan.enName}</span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-16">
                        {/* Section 1: Persona */}
                        <div className="space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary-900/5 flex items-center justify-center text-accent-gold"><User size={18} /></div>
                                <h3 className="text-[10px] font-bold tracking-[0.4em] text-primary-900/40 uppercase">Personal Essence</h3>
                            </div>
                            <div className="grid md:grid-cols-2 gap-12 px-4">
                                <div className="space-y-2">
                                    <input
                                        type="text" required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-transparent border-b border-accent-gold/20 py-4 font-cinzel font-bold text-primary-900 focus:border-primary-500 outline-none transition-colors"
                                        placeholder="FULL NAME"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <input
                                        type="tel" required
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full bg-transparent border-b border-accent-gold/20 py-4 font-cinzel font-bold text-primary-900 focus:border-primary-500 outline-none transition-colors"
                                        placeholder="PHONE"
                                    />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <input
                                        type="number" required
                                        value={formData.age}
                                        onChange={e => setFormData({ ...formData, age: e.target.value })}
                                        className="w-full bg-transparent border-b border-accent-gold/20 py-4 font-cinzel font-bold text-primary-900 focus:border-primary-500 outline-none transition-colors"
                                        placeholder="AGE (FOR PRACTICE INTENSITY ASSESSMENT)"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Experience */}
                        <div className="space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary-900/5 flex items-center justify-center text-accent-gold"><Activity size={18} /></div>
                                <h3 className="text-[10px] font-bold tracking-[0.4em] text-primary-900/40 uppercase">Practice Journey</h3>
                            </div>
                            <div className="grid md:grid-cols-3 gap-6 px-4">
                                {[
                                    { id: 'beginner', label: 'BEGINNER', desc: '0-6 MONTHS' },
                                    { id: 'intermediate', label: 'REGULAR', desc: '6M - 2 YEARS' },
                                    { id: 'advanced', label: 'DEVOTED', desc: '2+ YEARS' }
                                ].map(type => (
                                    <label
                                        key={type.id}
                                        className={`cursor-pointer p-8 rounded-[2rem] border transition-all duration-700 text-center flex flex-col items-center gap-2 ${formData.experience === type.id
                                            ? 'bg-primary-900 text-white border-primary-900 shadow-2xl scale-105'
                                            : 'bg-transparent border-accent-gold/10 text-primary-900/40 hover:border-primary-900'
                                            }`}
                                    >
                                        <input
                                            type="radio" name="experience" value={type.id}
                                            checked={formData.experience === type.id}
                                            onChange={e => setFormData({ ...formData, experience: e.target.value })}
                                            className="hidden"
                                        />
                                        <div className="text-[11px] font-bold tracking-[0.2em]">{type.label}</div>
                                        <div className={`text-[9px] tracking-widest opacity-60 ${formData.experience === type.id ? 'text-white' : ''}`}>{type.desc}</div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Section 3: Body */}
                        <div className="space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary-900/5 flex items-center justify-center text-accent-gold"><AlertCircle size={18} /></div>
                                <h3 className="text-[10px] font-bold tracking-[0.4em] text-primary-900/40 uppercase">Physical Sanctuary</h3>
                            </div>
                            <div className="flex flex-wrap gap-4 px-4">
                                {[
                                    { id: 'none', label: 'BALANCED' },
                                    { id: 'pregnant', label: 'PREGNANT' },
                                    { id: 'postpartum', label: 'POSTPARTUM' },
                                    { id: 'injury', label: 'SENSITIVITY/INJURY' },
                                    { id: 'surgery', label: 'RECENT SURGERY' },
                                ].map(cond => (
                                    <label
                                        key={cond.id}
                                        className={`cursor-pointer px-8 py-3 rounded-full border transition-all duration-500 text-[10px] font-bold tracking-widest uppercase ${formData.condition.includes(cond.id)
                                            ? 'bg-primary-900 text-white border-primary-900 shadow-xl'
                                            : 'bg-transparent text-primary-900/40 border-accent-gold/10 hover:border-primary-900'
                                            }`}
                                    >
                                        <input
                                            type="checkbox" value={cond.id}
                                            checked={formData.condition.includes(cond.id)}
                                            onChange={() => handleConditionChange(cond.id)}
                                            className="hidden"
                                        />
                                        {cond.label}
                                    </label>
                                ))}
                            </div>

                            {/* Conditional Inputs */}
                            <div className="px-4 space-y-8">
                                {formData.condition.includes('pregnant') && (
                                    <div className="animate-fade-in-up">
                                        <input
                                            type="text"
                                            value={formData.pregnantWeeks}
                                            onChange={e => setFormData({ ...formData, pregnantWeeks: e.target.value })}
                                            className="w-full bg-transparent border-b border-accent-gold/20 py-4 font-cinzel font-bold text-primary-900 focus:border-primary-500 outline-none"
                                            placeholder="CURRENT WEEK OF RADIANCE (E.G. 24 WEEKS)"
                                        />
                                    </div>
                                )}
                                {formData.condition.includes('injury') && (
                                    <div className="animate-fade-in-up">
                                        <input
                                            type="text"
                                            value={formData.injuryDetails}
                                            onChange={e => setFormData({ ...formData, injuryDetails: e.target.value })}
                                            className="w-full bg-transparent border-b border-accent-gold/20 py-4 font-cinzel font-bold text-primary-900 focus:border-primary-500 outline-none"
                                            placeholder="SENSITIVE AREAS OR CONDITIONS TO HONOR..."
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="pt-12 text-center space-y-8">
                            <button
                                type="submit"
                                className="w-full py-6 rounded-full bg-primary-900 text-white font-bold tracking-[0.5em] text-[10px] uppercase shadow-2xl shadow-primary-900/20 hover:bg-primary-500 hover:-translate-y-1 transition-all duration-700 flex items-center justify-center gap-4"
                            >
                                <Mail size={18} strokeWidth={1.5} />
                                Submit Application
                            </button>
                            <p className="text-[9px] text-primary-900/20 tracking-[0.2em] uppercase leading-loose">
                                Upon submission, your default mail client will open.<br />NAMASTE.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MembershipPurchase;
