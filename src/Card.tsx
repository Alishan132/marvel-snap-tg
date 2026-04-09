export const HeroCard = () => {
	return (
		<div className='h-[400px] w-[250px] relative border-8 border-white rounded-2xl flex items-center justify-center flex-col bg-[url("/venom.jpg")] bg-cover bg-center'>
			<div className='absolute top-[-5%] right-[-10%] hexagon w-[60px] h-[60px] bg-amber-700 flex items-center justify-center'>
				<div className='hexagon w-[56px] h-[56px] bg-amber-300 flex items-center justify-center'>
					<span className='text-white font-bold text-3xl'>10</span>
				</div>
			</div>

			<div className='w-[60px] h-[60px] bg-blue-400 rounded-full border-2 border-blue-900 -500 absolute top-[-5%] left-[-10%] flex items-center justify-center'>
				<span className='text-white font-bold text-3xl'>6</span>
			</div>

			<h1 className='absolute bottom-[-5%] text-5xl mt-auto text-center w-full text-black font-bold text-shadow-2xs'>
				Venom
			</h1>
		</div>
	)
}
