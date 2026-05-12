import React, { useState, useEffect } from 'react';
import { storage } from '../lib/firebase';
import { ref, uploadBytesResumable, getDownloadURL, listAll } from 'firebase/storage';
import { useAuth } from '../contexts/AuthContext';
import { Upload, X, Copy, Check, Image as ImageIcon, Loader, Camera } from 'lucide-react';
import { useNotification } from '../contexts/NotificationContext';

const MediaLibrary: React.FC<{ onSelect?: (url: string) => void }> = ({ onSelect }) => {
    const { user } = useAuth();
    const { notify } = useNotification();
    const [images, setImages] = useState<string[]>([]);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    // Fetch user's images
    useEffect(() => {
        if (!user) return;
        const fetchImages = async () => {
            const listRef = ref(storage, `uploads/${user.id}`);
            try {
                const res = await listAll(listRef);
                const urls = await Promise.all(res.items.map(item => getDownloadURL(item)));
                setImages(urls.reverse()); // Show newest first
            } catch (error) {
                console.error('Error listing images', error);
            }
        };
        fetchImages();
    }, [user]);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || !e.target.files[0] || !user) return;
        const file = e.target.files[0];
        const storageRef = ref(storage, `uploads/${user.id}/${Date.now()}_${file.name}`);
        const uploadTask = uploadBytesResumable(storageRef, file);

        setUploading(true);
        uploadTask.on('state_changed',
            (snapshot) => {
                const p = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setProgress(p);
            },
            (error) => {
                notify('error', '上傳失敗');
                setUploading(false);
            },
            async () => {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                setImages(prev => [downloadURL, ...prev]);
                setUploading(false);
                notify('success', '上傳成功！');
            }
        );
    };

    const copyToClipboard = (url: string) => {
        navigator.clipboard.writeText(url);
        notify('success', '連結已複製');
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <ImageIcon className="text-primary-500" /> 個人圖庫中心
            </h3>

            {/* Mobile-First Upload Area */}
            <div className="mb-8">
                <label className="block w-full aspect-[3/1] rounded-2xl border-2 border-dashed border-primary-200 bg-primary-50 hover:bg-primary-100 transition-colors cursor-pointer flex flex-col items-center justify-center relative overflow-hidden group">
                    <input type="file" className="hidden" accept="image/*" onChange={handleUpload} disabled={uploading} />
                    {uploading ? (
                        <div className="flex flex-col items-center gap-2 z-10">
                            <Loader className="animate-spin text-primary-500" size={32} />
                            <div className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-primary-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                            </div>
                            <span className="text-xs font-bold text-primary-700">正在上傳... {Math.round(progress)}%</span>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-3 group-hover:scale-105 transition-transform">
                            <div className="bg-white p-3 rounded-full shadow-sm text-primary-500">
                                <Upload size={24} />
                            </div>
                            <div className="text-center">
                                <p className="font-bold text-primary-900">點擊或拖曳上傳</p>
                                <p className="text-xs text-primary-400">支援手機相簿選取</p>
                            </div>
                        </div>
                    )}
                </label>
            </div>

            {/* Image Grid */}
            {images.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-100">
                    <Camera className="mx-auto text-gray-300 mb-3" size={48} />
                    <p className="text-gray-400 font-medium">目前沒有照片，快去拍照上傳吧！</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((url, idx) => (
                        <div key={idx} className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                            <img src={url} alt={`Upload ${idx}`} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                                <button
                                    onClick={() => onSelect ? onSelect(url) : copyToClipboard(url)}
                                    className="bg-white text-gray-900 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 hover:bg-gray-100 w-full justify-center"
                                >
                                    {onSelect ? <Check size={14} /> : <Copy size={14} />}
                                    {onSelect ? '選擇' : '複製連結'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MediaLibrary;
