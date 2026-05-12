import React, { useMemo, useState, useEffect } from 'react';
import { ABOUT_VARIANTS, SOCIAL_LINKS } from '../constants';
import { useData } from '../contexts/DataContext';
import { Instagram, Facebook, Youtube, MessageCircle, ShieldCheck, Edit2, Save, X, Camera, Plus, Trash2 } from 'lucide-react';
import ImagePicker from '../components/ImagePicker';

import { useAuth } from '../contexts/AuthContext';

const About: React.FC = () => {
  const { teacherProfile, persona, siteContent, updateSiteContent, updateTeacherProfile } = useData();
  const { user, isAdmin } = useAuth();
  const [isEditMode, setIsEditMode] = useState(false);
  const [editForm, setEditForm] = useState(siteContent.about);
  const [profileForm, setProfileForm] = useState(teacherProfile);

  const teacherName = user?.name || teacherProfile.name;
  const teacherImage = profileForm.image || user?.avatar;

  // Sync with global state
  useEffect(() => {
    setEditForm(siteContent.about);
    setProfileForm(teacherProfile);
  }, [siteContent.about, teacherProfile]);

  // Display bio from siteContent if exists, otherwise persona
  const displayBio = useMemo(() => {
    if (siteContent.about.title && siteContent.about.content) {
      return { title: siteContent.about.title, content: siteContent.about.content };
    }
    const variants = persona?.variants || [];
    if (variants.length === 0) return { title: `關於 ${teacherName}`, content: "專業瑜伽導師" };
    return variants[0].about;
  }, [persona, teacherName, siteContent.about]);

  const handleSave = () => {
    updateSiteContent({ about: editForm });
    updateTeacherProfile(profileForm);
    setIsEditMode(false);
  };

  return (
    <div className="pt-8 pb-20 px-4 max-w-6xl mx-auto animate-fade-in relative">
      {/* Admin Toggle */}
      {isAdmin && (
        <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-3">
          <button
            onClick={() => {
              if (isEditMode) handleSave();
              else setIsEditMode(true);
            }}
            className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all ${isEditMode ? 'bg-green-500 text-white' : 'bg-primary-900 text-white hover:scale-110'}`}
          >
            {isEditMode ? <Save size={24} /> : <Edit2 size={24} />}
          </button>
          {isEditMode && (
            <button
              onClick={() => {
                setIsEditMode(false);
                setEditForm(siteContent.about);
                setProfileForm(teacherProfile);
              }}
              className="w-14 h-14 rounded-full bg-white text-gray-400 shadow-xl flex items-center justify-center hover:text-red-500 transition-colors"
            >
              <X size={24} />
            </button>
          )}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Image Side */}
        <div className={`relative group ${isEditMode ? 'ring-4 ring-primary-500 rounded-3xl' : ''}`}>
          <div className="absolute top-4 -left-4 w-full h-full bg-accent-green rounded-3xl -z-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>

          {isEditMode ? (
            <div className="relative w-full h-[600px] overflow-hidden rounded-3xl">
              <ImagePicker
                value={profileForm.image}
                onChange={(image) => setProfileForm({ ...profileForm, image })}
                aspectRatio="square"
              />
              <div className="absolute inset-x-0 bottom-0 bg-black/50 text-white py-4 text-center text-xs font-bold backdrop-blur-sm pointer-events-none">
                點擊更換頭像 (建議直式或正方形)
              </div>
            </div>
          ) : (
            <img
              src={teacherImage}
              alt={teacherName}
              referrerPolicy="no-referrer"
              className="w-full h-[600px] object-cover rounded-3xl shadow-lg transition-transform duration-500 group-hover:scale-[1.01]"
            />
          )}
        </div>

        {/* Text Side */}
        <div className="space-y-6">
          <div>
            <span className="text-primary-500 font-medium tracking-wider">TEACHER</span>
            {isEditMode ? (
              <div className="space-y-2 mt-2">
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full text-4xl font-serif text-primary-900 border-b-2 border-primary-100 focus:border-primary-500 outline-none pb-1"
                />
                <input
                  type="text"
                  value={profileForm.title}
                  onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                  className="w-full text-gray-500 border-b border-gray-100 focus:border-primary-300 outline-none px-1"
                  placeholder="職稱 (例如: 資深瑜伽導師)"
                />
              </div>
            ) : (
              <>
                <h1 className="text-4xl font-serif text-primary-900 mt-2">{teacherName}</h1>
                <p className="text-gray-500 mt-1">{teacherProfile.title}</p>
              </>
            )}
          </div>

          <div className="prose prose-stone text-gray-600 leading-relaxed">
            {isEditMode ? (
              <div className="space-y-3 bg-gray-50 p-4 rounded-2xl">
                <input
                  type="text"
                  value={editForm.title || ''}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full font-bold text-gray-800 border-b border-gray-200 focus:border-primary-500 outline-none px-2 py-1 bg-transparent"
                  placeholder="自傳選題 (例如: 關於這場旅程)"
                />
                <textarea
                  value={editForm.content || ''}
                  onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                  className="w-full text-sm border-none focus:ring-0 outline-none bg-transparent h-48 resize-none"
                  placeholder="輸入您的自傳內容..."
                />
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{displayBio.title}</h3>
                <p>{displayBio.content}</p>
              </>
            )}
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4">專業認證與擅長領域</h3>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-primary-50 text-primary-600 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-primary-100 transition-colors cursor-default border border-primary-100 flex items-center gap-1.5 shadow-sm">
                <ShieldCheck size={14} className="text-blue-500" />
                RYT-500 官方認證
              </span>
              <span className="bg-primary-50 text-primary-600 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-primary-100 transition-colors cursor-default">
                孕婦瑜伽認證
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {profileForm.specialties.map((spec, index) => (
                <div key={index} className="group/tag relative">
                  <span className={`bg-gray-50 text-gray-500 px-3 py-1 rounded-full text-xs transition-colors hover:bg-gray-100 ${isEditMode ? 'pr-8' : ''}`}>
                    {spec}
                  </span>
                  {isEditMode && (
                    <button
                      onClick={() => {
                        const newSpecs = [...profileForm.specialties];
                        newSpecs.splice(index, 1);
                        setProfileForm({ ...profileForm, specialties: newSpecs });
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-red-300 hover:text-red-500"
                    >
                      <Trash2 size={10} />
                    </button>
                  )}
                </div>
              ))}
              {isEditMode && (
                <button
                  onClick={() => {
                    const newSpec = prompt('輸入新專長:');
                    if (newSpec) setProfileForm({ ...profileForm, specialties: [...profileForm.specialties, newSpec] });
                  }}
                  className="bg-primary-50 text-primary-600 px-3 py-1 rounded-full text-xs font-bold border border-primary-100 flex items-center gap-1"
                >
                  <Plus size={10} /> 新增
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 rounded-full hover:bg-accent-pink hover:text-primary-900 transition-all duration-300 hover:scale-110 text-gray-500 shadow-sm hover:shadow-md flex items-center justify-center group"
              title="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 rounded-full hover:bg-accent-blue hover:text-primary-900 transition-all duration-300 hover:scale-110 text-gray-500 shadow-sm hover:shadow-md flex items-center justify-center group"
              title="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 rounded-full hover:bg-red-50 hover:text-red-500 transition-all duration-300 hover:scale-110 text-gray-500 shadow-sm hover:shadow-md flex items-center justify-center group"
              title="YouTube"
            >
              <Youtube size={20} />
            </a>
            <a
              href={SOCIAL_LINKS.line}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 rounded-full hover:bg-green-50 hover:text-green-600 transition-all duration-300 hover:scale-110 text-gray-500 shadow-sm hover:shadow-md flex items-center justify-center group"
              title="LINE"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
