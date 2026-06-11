function Profile() {
  return (
    // flex items-center makes everything sit in one clean, short row
    <div className="flex items-center gap-3">
      
      {/* Small Circular Avatar */}
      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-700 border border-slate-200">
        👤
      </div>
      
      {/* Name and Designation aligned next to the icon */}
      <div className="text-left">
        <h2 className="text-xs font-bold text-slate-200 leading-tight">
          Rohit Sharma
        </h2>
        <p className="text-[10px] text-zinc-100 font-medium">
          Frontend Intern
        </p>
      </div>

      {/* Tiny Online Dot */}
      <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
        ● Online
      </span>
    </div>
  );
}

export default Profile;