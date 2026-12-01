import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import {
    User, Mail, Lock, Sparkles, ArrowRight, Facebook, AlertCircle, Info,
    Globe, Calendar, Camera, Upload, Check
} from 'lucide-react';
import { cn } from '../lib/utils';
import { PRESET_AVATARS } from '../data/avatars';
import { POPULAR_COUNTRIES, compressAvatarFile } from '../lib/imageUtils';

export function RegisterPage() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [age, setAge] = useState('');
    const [country, setCountry] = useState('Bénin');
    const [customCountry, setCustomCountry] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
    const [selectedAvatar, setSelectedAvatar] = useState(PRESET_AVATARS[0].url);
    const [isCustomPhoto, setIsCustomPhoto] = useState(false);
    const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [socialNotice, setSocialNotice] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { register } = useAuth();
    const navigate = useNavigate();

    const diets = ['100% Naturel (Sans Cubes)', 'Végétarien', 'Halal', 'Sans Piment', 'Pimenté', 'Rapide'];

    const toggleDiet = (diet: string) => {
        setSelectedDiets(prev =>
            prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]
        );
    };

    const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setError(null);
        setIsUploadingPhoto(true);
        try {
            const compressedDataUrl = await compressAvatarFile(file, 256, 0.82);
            setSelectedAvatar(compressedDataUrl);
            setIsCustomPhoto(true);
        } catch (err: any) {
            setError(err?.message || "Erreur lors du chargement de votre photo.");
        } finally {
            setIsUploadingPhoto(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const finalCountry = country === 'Autre' ? customCountry.trim() : country;

        if (!firstName.trim() || !lastName.trim()) {
            setError('Veuillez saisir votre prénom et votre nom.');
            return;
        }

        const parsedAge = Number(age);
        if (!age || Number.isNaN(parsedAge) || parsedAge < 10 || parsedAge > 110) {
            setError('Veuillez saisir un âge valide (entre 10 et 110 ans).');
            return;
        }

        if (!finalCountry) {
            setError('Veuillez préciser votre pays de résidence.');
            return;
        }

        if (password.length < 4) {
            setError('Le mot de passe doit comporter au moins 4 caractères.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Les deux mots de passe ne correspondent pas.');
            return;
        }

        const res = register({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            name: `${firstName.trim()} ${lastName.trim()}`,
            age: parsedAge,
            country: finalCountry,
            email,
            password,
            diets: selectedDiets,
            avatar: selectedAvatar
        });

        if (!res.success) {
            setError(res.error || "Erreur lors de la création du compte.");
            return;
        }

        navigate('/profile');
    };

    const handleSocialClick = (provider: string) => {
        setSocialNotice(`L'inscription rapide via ${provider} sera disponible sur les stores d'applications. Veuillez renseigner le formulaire ci-dessous.`);
        setTimeout(() => setSocialNotice(null), 5000);
    };

    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col p-6 sm:p-8 pb-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md mx-auto flex-1 flex flex-col justify-center"
            >
                <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
                        <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <h1 className="text-3xl font-serif font-black text-gray-900 mb-1">Devenir Chef</h1>
                    <p className="text-gray-500 font-medium text-xs">
                        100% gratuit — Créez votre profil pour sauvegarder vos recettes et personnaliser l'application.
                    </p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-5 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-red-700 text-xs font-semibold leading-relaxed"
                    >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{error}</span>
                    </motion.div>
                )}

                {socialNotice && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-5 p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-2.5 text-amber-800 text-xs font-medium leading-relaxed"
                    >
                        <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                        <span>{socialNotice}</span>
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Prénom & Nom */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Prénom</label>
                            <div className="relative group">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                                <input
                                    type="text"
                                    required
                                    value={firstName}
                                    onChange={(e) => {
                                        setFirstName(e.target.value);
                                        if (error) setError(null);
                                    }}
                                    placeholder="ex: Aminata"
                                    className="w-full bg-white border border-gray-200 focus:border-primary/40 focus:ring-4 focus:ring-primary/5 pl-10 pr-3 py-3 rounded-2xl outline-none transition-all font-medium text-gray-900 text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Nom</label>
                            <div className="relative group">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                                <input
                                    type="text"
                                    required
                                    value={lastName}
                                    onChange={(e) => {
                                        setLastName(e.target.value);
                                        if (error) setError(null);
                                    }}
                                    placeholder="ex: Diallo"
                                    className="w-full bg-white border border-gray-200 focus:border-primary/40 focus:ring-4 focus:ring-primary/5 pl-10 pr-3 py-3 rounded-2xl outline-none transition-all font-medium text-gray-900 text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Âge & Pays */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Âge</label>
                            <div className="relative group">
                                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                                <input
                                    type="number"
                                    min={10}
                                    max={110}
                                    required
                                    value={age}
                                    onChange={(e) => {
                                        setAge(e.target.value);
                                        if (error) setError(null);
                                    }}
                                    placeholder="ex: 28"
                                    className="w-full bg-white border border-gray-200 focus:border-primary/40 focus:ring-4 focus:ring-primary/5 pl-10 pr-3 py-3 rounded-2xl outline-none transition-all font-medium text-gray-900 text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Pays</label>
                            <div className="relative group">
                                <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors pointer-events-none" />
                                <select
                                    value={country}
                                    onChange={(e) => {
                                        setCountry(e.target.value);
                                        if (error) setError(null);
                                    }}
                                    className="w-full bg-white border border-gray-200 focus:border-primary/40 focus:ring-4 focus:ring-primary/5 pl-10 pr-3 py-3 rounded-2xl outline-none transition-all font-medium text-gray-900 text-sm appearance-none cursor-pointer"
                                >
                                    {POPULAR_COUNTRIES.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {country === 'Autre' && (
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Précisez votre pays</label>
                            <input
                                type="text"
                                required
                                value={customCountry}
                                onChange={(e) => setCustomCountry(e.target.value)}
                                placeholder="ex: Sénégal, Gabon, Allemagne..."
                                className="w-full bg-white border border-gray-200 focus:border-primary/40 focus:ring-4 focus:ring-primary/5 px-4 py-3 rounded-2xl outline-none transition-all font-medium text-gray-900 text-sm"
                            />
                        </div>
                    )}

                    {/* Email */}
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Email</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (error) setError(null);
                                }}
                                placeholder="votre@email.com"
                                className="w-full bg-white border border-gray-200 focus:border-primary/40 focus:ring-4 focus:ring-primary/5 px-11 py-3 rounded-2xl outline-none transition-all font-medium text-gray-900 text-sm"
                            />
                        </div>
                    </div>

                    {/* Password & Confirm */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Mot de passe</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (error) setError(null);
                                    }}
                                    placeholder="Min. 4 car."
                                    className="w-full bg-white border border-gray-200 focus:border-primary/40 focus:ring-4 focus:ring-primary/5 px-11 py-3 rounded-2xl outline-none transition-all font-medium text-gray-900 text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Confirmation</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => {
                                        setConfirmPassword(e.target.value);
                                        if (error) setError(null);
                                    }}
                                    placeholder="Répétez"
                                    className="w-full bg-white border border-gray-200 focus:border-primary/40 focus:ring-4 focus:ring-primary/5 px-11 py-3 rounded-2xl outline-none transition-all font-medium text-gray-900 text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Photo de profil personnalisée OU Avatar */}
                    <div className="space-y-2.5 pt-1">
                        <div className="flex items-center justify-between px-1">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                Photo de Profil ou Avatar Chef
                            </label>
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUploadingPhoto}
                                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary hover:underline"
                            >
                                <Upload className="w-3.5 h-3.5" />
                                {isUploadingPhoto ? 'Chargement...' : 'Importer ma photo'}
                            </button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handlePhotoUpload}
                                className="hidden"
                            />
                        </div>

                        <div className="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm space-y-3">
                            {/* Aperçu actuel + bouton import photo */}
                            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                                <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-orange-50 border-2 border-primary/20 shrink-0">
                                    <img src={selectedAvatar} alt="Aperçu profil" className="w-full h-full object-cover" />
                                    {isCustomPhoto && (
                                        <div className="absolute bottom-0.5 right-0.5 bg-emerald-500 text-white rounded-full p-0.5 shadow">
                                            <Check className="w-2.5 h-2.5" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold text-gray-900">
                                        {isCustomPhoto ? 'Votre photo personnelle' : 'Avatar Chef sélectionné'}
                                    </p>
                                    <p className="text-[10px] text-gray-500">
                                        Choisissez un avatar ci-dessous ou importez votre propre photo.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="p-2.5 bg-orange-50 hover:bg-orange-100 text-primary rounded-xl transition-colors shrink-0"
                                    title="Importer votre propre photo"
                                >
                                    <Camera className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Grille d'avatars prédéfinis */}
                            <div className="grid grid-cols-4 gap-2.5">
                                {PRESET_AVATARS.map((avatar) => (
                                    <button
                                        key={avatar.id}
                                        type="button"
                                        onClick={() => {
                                            setSelectedAvatar(avatar.url);
                                            setIsCustomPhoto(false);
                                        }}
                                        className={cn(
                                            "relative aspect-square rounded-xl overflow-hidden transition-all duration-200",
                                            !isCustomPhoto && selectedAvatar === avatar.url
                                                ? "ring-3 ring-primary ring-offset-2 scale-95"
                                                : "opacity-60 hover:opacity-100 hover:scale-105"
                                        )}
                                    >
                                        <img src={avatar.url} alt={avatar.label} className="w-full h-full object-cover" />
                                        {!isCustomPhoto && selectedAvatar === avatar.url && (
                                            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                                                <div className="bg-white rounded-full p-0.5 shadow-md">
                                                    <Sparkles className="w-2.5 h-2.5 text-primary fill-primary" />
                                                </div>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 pt-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Préférences Culinaires</label>
                        <div className="flex flex-wrap gap-1.5">
                            {diets.map((diet) => (
                                <button
                                    key={diet}
                                    type="button"
                                    onClick={() => toggleDiet(diet)}
                                    className={cn(
                                        "px-3 py-1.5 rounded-xl text-xs font-bold transition-all border",
                                        selectedDiets.includes(diet)
                                            ? "bg-primary border-primary text-white shadow-sm"
                                            : "bg-white border-gray-200 text-gray-600 hover:border-primary/40"
                                    )}
                                >
                                    {diet}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 rounded-2xl font-bold shadow-xl shadow-gray-900/10 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm mt-3"
                    >
                        Créer mon profil
                        <ArrowRight className="w-4 h-4" />
                    </button>

                    <p className="text-[10px] text-center text-gray-400 px-4 leading-relaxed">
                        Ces informations nous permettent de garder l'application gratuite et adaptée à chaque pays de notre communauté.
                    </p>
                </form>

                <div className="mt-6 flex flex-col gap-3">
                    <div className="flex items-center gap-4 my-1">
                        <div className="h-[1px] flex-1 bg-gray-200" />
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">ou s'inscrire avec</span>
                        <div className="h-[1px] flex-1 bg-gray-200" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={() => handleSocialClick('Google')}
                            className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm active:scale-95"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            <span className="text-xs font-bold text-gray-700">Google</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSocialClick('Facebook')}
                            className="flex items-center justify-center gap-2 py-3 bg-[#1877F2] rounded-2xl hover:bg-[#166fe5] transition-colors shadow-sm active:scale-95 text-white"
                        >
                            <Facebook className="w-4 h-4 fill-white" />
                            <span className="text-xs font-bold">Facebook</span>
                        </button>
                    </div>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                        Déjà inscrit ?{' '}
                        <Link to="/login" className="text-primary font-bold hover:underline">Se connecter</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
