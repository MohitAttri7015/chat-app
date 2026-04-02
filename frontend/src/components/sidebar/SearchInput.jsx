import { IoSearchSharp } from "react-icons/io5";
import { useState } from "react";
import { useSearch } from "../../hooks/useSearch.js";

const SearchInput = () => {
	const [search, setSearch] = useState("");
	const { search: handleSearch } = useSearch();
	const handleSubmit = (e) => {
		e.preventDefault();
		handleSearch({ search, setSearch });
	};
	return (
		<form className='flex items-center gap-2' onSubmit={handleSubmit}>
			<input 
				type='text' 
				placeholder='Search…' 
				className='input input-bordered rounded-full' 
				value={search}
				onChange={(e) => setSearch(e.target.value)}
			/>
			<button type='submit' className='btn btn-circle bg-sky-500 text-white'>
				<IoSearchSharp className='w-6 h-6 outline-none' />
			</button>
		</form>
	);
};
export default SearchInput;