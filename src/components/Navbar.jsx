import Profile from "./Profile";

function Navbar() {
  return (
    // flex justify-end pushes the profile badge all the way to the right side
    <div className="w-full bg-zinc-500 border-b border-slate-100 p-4 flex justify-end items-center px-8">
      <Profile />
    </div>
  );
}

export default Navbar;