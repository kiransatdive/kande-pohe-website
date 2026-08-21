import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Check, ChevronLeft, ChevronRight, Upload, Camera, 
  User, GraduationCap, Coffee, Users
} from 'lucide-react';
import logo from '../assets/logo.png';

const steps = [
  { id: 1, title: 'Basic Details', icon: User },
  { id: 2, title: 'Education & Career', icon: GraduationCap },
  { id: 3, title: 'Lifestyle', icon: Coffee },
  { id: 4, title: 'Family', icon: Users },
  { id: 5, title: 'Photo Upload', icon: Camera },
];

const ProfileSetup: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  
  // Dummy state to handle inputs - in a real app this would be a large object or handled by react-hook-form
  const [formData, setFormData] = useState({
    // Basic
    profileCreatedFor: 'Self', gender: '', maritalStatus: '', dob: '', timeOfBirth: '', birthPlace: '', height: '', weight: '', bloodGroup: '', country: 'India', state: '', city: '', about: '', disability: 'None',
    // Education & Career
    educationLevel: '', educationField: '', degreeName: '', workingWith: '', workingAs: '', annualIncome: '',
    // Lifestyle
    skinTone: '', bodyType: '', spectacles: 'No', smoke: 'No', drink: 'No', diet: 'Vegetarian', cook: '0', pets: 'No', tourAbroad: 'No', settleAbroad: 'No', firstNotice: '',
    // Family
    fatherStatus: '', motherStatus: '', brothers: '0', marriedBrothers: '0', sisters: '0', nativePlace: '', gotra: '', interCaste: 'No', livingSeparately: 'No', familyType: 'Nuclear', affluence: 'Middle Class', property: '',
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo(0, 0);
    } else {
      // Final Submit
      navigate('/');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <img src={logo} alt="Logo" className="h-10 object-contain cursor-pointer" onClick={() => navigate('/')} />
          <div className="text-sm font-medium text-gray-500">
            Step <span className="text-brand-primary">{currentStep}</span> of {steps.length}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center">
        {/* Stepper */}
        <div className="w-full mb-10 overflow-x-auto pb-4">
          <div className="flex justify-between items-center min-w-[600px] relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-gray-200 z-0"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-brand-primary z-0 transition-all duration-300" 
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>
            
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    isActive ? 'border-brand-primary bg-white text-brand-primary' : 
                    isCompleted ? 'border-brand-primary bg-brand-primary text-white' : 
                    'border-gray-300 bg-white text-gray-400'
                  }`}>
                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <span className={`text-xs font-medium ${isActive || isCompleted ? 'text-gray-800' : 'text-gray-400'}`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl w-full p-6 sm:p-10 border border-gray-100">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            {steps[currentStep - 1].title}
          </h2>
          <p className="text-gray-500 mb-8">Please fill in your details accurately to find the perfect match.</p>

          <form onSubmit={handleNext}>
            {/* STEP 1: Basic Details */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Profile Created For</label>
                  <select name="profileCreatedFor" value={formData.profileCreatedFor} onChange={handleChange} className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="Self">Self</option>
                    <option value="Son">Son</option>
                    <option value="Daughter">Daughter</option>
                    <option value="Brother">Brother</option>
                    <option value="Sister">Sister</option>
                    <option value="Relative">Relative</option>
                    <option value="Friend">Friend</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Marital Status</label>
                  <select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="">Select Status</option>
                    <option value="Never Married">Never Married</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Widowed">Widowed</option>
                    <option value="Awaiting Divorce">Awaiting Divorce</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Time of Birth</label>
                  <input type="time" name="timeOfBirth" value={formData.timeOfBirth} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Birth Place</label>
                  <input type="text" name="birthPlace" value={formData.birthPlace} onChange={handleChange} placeholder="e.g., Pune" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Height (cm)</label>
                  <input type="number" name="height" value={formData.height} onChange={handleChange} placeholder="e.g., 170" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Weight (kg)</label>
                  <input type="number" name="weight" value={formData.weight} onChange={handleChange} placeholder="e.g., 70" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Blood Group</label>
                  <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">City</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="e.g., Pune" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700">About Yourself</label>
                  <textarea name="about" value={formData.about} onChange={handleChange} rows={4} placeholder="Write a few lines about yourself..." required className="p-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm resize-none"></textarea>
                </div>
              </div>
            )}

            {/* STEP 2: Education & Career */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Education Level</label>
                  <input type="text" name="educationLevel" value={formData.educationLevel} onChange={handleChange} placeholder="e.g., Post Graduate" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Education Field</label>
                  <input type="text" name="educationField" value={formData.educationField} onChange={handleChange} placeholder="e.g., Engineering" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Degree Name</label>
                  <input type="text" name="degreeName" value={formData.degreeName} onChange={handleChange} placeholder="e.g., B.Tech in Computer Science" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Working With</label>
                  <select name="workingWith" value={formData.workingWith} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="">Select Option</option>
                    <option value="Private Company">Private Company</option>
                    <option value="Government">Government</option>
                    <option value="Self Employed">Self Employed</option>
                    <option value="Not Working">Not Working</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Working As (Designation)</label>
                  <input type="text" name="workingAs" value={formData.workingAs} onChange={handleChange} placeholder="e.g., Software Engineer" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Annual Income</label>
                  <select name="annualIncome" value={formData.annualIncome} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="">Select Income</option>
                    <option value="0 - 3 Lakhs">0 - 3 Lakhs</option>
                    <option value="3 - 6 Lakhs">3 - 6 Lakhs</option>
                    <option value="6 - 10 Lakhs">6 - 10 Lakhs</option>
                    <option value="10 - 15 Lakhs">10 - 15 Lakhs</option>
                    <option value="15+ Lakhs">15+ Lakhs</option>
                  </select>
                </div>
              </div>
            )}

            {/* STEP 3: Lifestyle */}
            {currentStep === 3 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Diet</label>
                  <select name="diet" value={formData.diet} onChange={handleChange} className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Non-Vegetarian">Non-Vegetarian</option>
                    <option value="Eggetarian">Eggetarian</option>
                    <option value="Vegan">Vegan</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Skin Tone</label>
                  <select name="skinTone" value={formData.skinTone} onChange={handleChange} className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="">Select Tone</option>
                    <option value="Fair">Fair</option>
                    <option value="Wheatish">Wheatish</option>
                    <option value="Dark">Dark</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Body Type</label>
                  <select name="bodyType" value={formData.bodyType} onChange={handleChange} className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="">Select Body Type</option>
                    <option value="Slim">Slim</option>
                    <option value="Average">Average</option>
                    <option value="Athletic">Athletic</option>
                    <option value="Heavy">Heavy</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Smoke?</label>
                  <select name="smoke" value={formData.smoke} onChange={handleChange} className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                    <option value="Occasionally">Occasionally</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Drink?</label>
                  <select name="drink" value={formData.drink} onChange={handleChange} className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                    <option value="Occasionally">Occasionally</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700">First Thing People Notice About Me</label>
                  <input type="text" name="firstNotice" value={formData.firstNotice} onChange={handleChange} placeholder="e.g., My smile" className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
              </div>
            )}

            {/* STEP 4: Family Details */}
            {currentStep === 4 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Family Type</label>
                  <select name="familyType" value={formData.familyType} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="Nuclear">Nuclear</option>
                    <option value="Joint">Joint</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Family Affluence</label>
                  <select name="affluence" value={formData.affluence} onChange={handleChange} required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm bg-white">
                    <option value="Middle Class">Middle Class</option>
                    <option value="Upper Middle Class">Upper Middle Class</option>
                    <option value="Rich/Affluent">Rich/Affluent</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Father's Status</label>
                  <input type="text" name="fatherStatus" value={formData.fatherStatus} onChange={handleChange} placeholder="e.g., Retired, Employed, Business" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Mother's Status</label>
                  <input type="text" name="motherStatus" value={formData.motherStatus} onChange={handleChange} placeholder="e.g., Homemaker, Employed" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Number of Brothers</label>
                  <input type="number" name="brothers" value={formData.brothers} onChange={handleChange} min="0" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Number of Sisters</label>
                  <input type="number" name="sisters" value={formData.sisters} onChange={handleChange} min="0" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Native Place</label>
                  <input type="text" name="nativePlace" value={formData.nativePlace} onChange={handleChange} placeholder="e.g., Satara" required className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Gotra</label>
                  <input type="text" name="gotra" value={formData.gotra} onChange={handleChange} placeholder="e.g., Kashyap" className="h-11 px-3 border border-gray-300 rounded-lg outline-none focus:border-brand-primary text-sm" />
                </div>
              </div>
            )}

            {/* STEP 5: Photo Upload */}
            {currentStep === 5 && (
              <div className="flex flex-col items-center animate-in fade-in slide-in-from-right-8 duration-500 py-6">
                <div className="w-full max-w-md">
                  <div className="border-2 border-dashed border-brand-primary/40 bg-brand-primary/5 rounded-2xl p-8 flex flex-col items-center justify-center text-center relative hover:bg-brand-primary/10 transition-colors">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handlePhotoUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    
                    {photoPreview ? (
                      <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4">
                        <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-primary mb-4">
                        <Camera className="w-8 h-8" />
                      </div>
                    )}

                    <h3 className="text-lg font-semibold text-gray-800 mb-1">Upload Profile Photo</h3>
                    <p className="text-sm text-gray-500 max-w-xs mb-4">Drag and drop or click to upload a clear front-facing photo.</p>
                    
                    <button type="button" className="px-6 py-2 bg-white border border-gray-200 shadow-sm rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2 pointer-events-none">
                      <Upload className="w-4 h-4" />
                      Browse Files
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all ${
                  currentStep === 1 
                    ? 'text-gray-400 cursor-not-allowed opacity-0 pointer-events-none' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </button>
              
              <button
                type="submit"
                className="flex items-center gap-2 px-8 py-2.5 bg-brand-primary text-white rounded-lg font-medium hover:bg-brand-primary-hover shadow-md hover:shadow-lg transition-all"
              >
                {currentStep === steps.length ? 'Complete Setup' : 'Continue'}
                {currentStep !== steps.length && <ChevronRight className="w-5 h-5" />}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ProfileSetup;
