import { useEffect, useState } from "react";
import { SearchIcon } from "lucide-react";
// search box + tag / pinned / sort dropdowns. Calls onChange({ field: value }).
const NoteFilters = ({ filters, tags, onChange }) => {
    const [searchText, setSearchText] = useState(filters.search);
    // wait until the user stops typing for 400 ms before searching
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchText !== filters.search) onChange({ search: searchText });
        }, 400);
        return () => clearTimeout(timer);
    }, [searchText]); // eslint-disable-line react-hooks/exhaustive-deps
    return (
        <div className="grid grid-cols-2 md:flex gap-2 mb-6">
            <label className="input input-bordered flex items-center gap-2 grow col-span-2">
                <SearchIcon className="size-4 opacity-60" />
                <input
                    type="text"
                    className="grow"
                    placeholder="Search titles and content..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
            </label>
            <select className="select select-bordered col-span-2 md:col-span-1" value={filters.tag} onChange={(e) => onChange({
                tag: e.target.value
            })}>
                <option value="">All tags</option>
                {tags.map((tag) => (
                    <option key={tag} value={tag}>#{tag}</option>
                ))}
            </select>
            <select className="select select-bordered min-w-0 pl-3 pr-8 md:pl-4 md:pr-10" value={filters.pinned} onChange={(e) =>
                onChange({ pinned: e.target.value })}>
                <option value="">Pinned + unpinned</option>
                <option value="true">Pinned only</option>
                <option value="false">Unpinned only</option>
            </select>
            <select className="select select-bordered min-w-0 pl-3 pr-8 md:pl-4 md:pr-10" value={filters.sort} onChange={(e) =>
                onChange({ sort: e.target.value })}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
            </select>
        </div>
    );
};
export default NoteFilters;