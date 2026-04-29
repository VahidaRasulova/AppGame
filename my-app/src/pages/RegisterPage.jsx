import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

function RegisterPage() {
    const navigate = useNavigate();
  return (
   <main className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
                    <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary-container/20 rounded-full blur-[100px]"></div>
                    <div className="absolute bottom-[-5%] left-[-5%] w-80 h-80 bg-tertiary-container/30 rounded-full blur-[80px]"></div>
                    <div className="w-full max-w-4xl grid md:grid-cols-12 gap-0 relative z-10 bg-white rounded-xl shadow-2xl overflow-hidden">
                        <div className="md:col-span-5 bg-primary p-8 md:p-12 flex flex-col justify-between relative">
                            <div className="relative z-10">
                                <h1 className="text-on-primary font-headline font-black text-4xl italic">Adventure Academy</h1>
                                <p className="text-on-primary/80 mt-4 font-medium text-lg">Yeni bir dünya seni gözləyir! Hazırsan?</p>
                            </div>
                            <div className="relative z-10 my-8 flex justify-center">
                                <img className="w-48 h-48 object-contain drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLJtgpDx_1AKJQ6hF8NEQf2j8ccx42BqpTqyHZtgQdrXjZx1maf1oIOItenBONac_tE3R02bK9RfCY3h5NCwMwuRryO65R2wSxs5_5tqdCiH3CJW3IWWBHTiwDvQP_YLRAN0XQfbZERItMm30H6pCch3QsX8dad4b7_yid-NNevVaoKyez-OxplBG2y-ZUl3KkS1yxa9n-Qyi2NUwwzXg07lGPbDdr27Jnz-5UJwwxCvC_v1-bjjxiDWEO_1rUQ6UDJXubOX5hnN_T"/>
                            </div>
                            <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-lg p-4">
                                <div className="flex items-center gap-3"><span className="material-symbols-outlined text-on-tertiary-fixed">auto_awesome</span><span className="text-on-primary text-sm font-bold uppercase">Addım-addım Qeydiyyat</span></div>
                            </div>
                        </div>
                        <div className="md:col-span-7 p-8 md:p-12 bg-white">
                            <h2 className="text-3xl font-headline font-bold mb-8">Salam, Gənc Macəraçı!</h2>
                            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
                                <input className="w-full p-4 bg-surface-container-low border-none rounded-lg" placeholder="Gənc Macəraçının Ləqəbi" type="text"/>
                                <input className="w-full p-4 bg-surface-container-low border-none rounded-lg" placeholder="Valideynin E-poçt Ünvanı" type="email"/>
                                <input className="w-full p-4 bg-surface-container-low border-none rounded-lg" placeholder="Gizli Şifrə" type="password"/>
                               <NavLink
                            to="/" >  <button className="w-full mt-10 py-5 bg-primary text-on-primary font-headline font-extrabold text-xl rounded-xl shadow-lg" type="submit">Macəraya Başla!</button></NavLink> 
                            </form>
                            <p className="text-center mt-6 text-sm">Artıq hesabın var? <button onClick={() => navigate('/login')} className="text-primary font-bold">Daxil ol</button></p>
                        </div>
                    </div>
                </main>
  )
}

export default RegisterPage