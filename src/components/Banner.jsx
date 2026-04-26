import bannerImg from '/book.webp'

const Banner = () => {
    return (
        <div className="grid grid-cols-2 items-center mt-12 gap-12">
            {/* left */}
            <div className=' space-y-6'>
                <p className="bg-orange-100 text-orange-600 rounded-full px-3 py-1 w-1/2">Trusted by 40,000+ authors</p>

                <h1 className="text-7xl font-bold">Write <span className="text-orange-500 ">Better</span> <br /> Publish Smarter</h1>

                <p className="text-gray-400">The all-in-one toolkit for serious writers. From first draft to bestseller — AI writing assistants, cover designers, formatting tools, and publisher submission managers
                </p>

                <div>
                    <button className="btn bg-black text-white">Browse All Tools</button>
                    <button className="btn ">Demo Video</button>
                </div>

            </div>

            {/* right */}
            <div>
                <img className='max-h-[600px] w-full rounded-2xl' src={bannerImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;