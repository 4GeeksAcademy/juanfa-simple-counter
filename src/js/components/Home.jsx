import SimpleCounter from "./SimpleCounter";

function calculateSeconds(aCounter, placeValue) {
	return Math.floor(aCounter / placeValue) % 10;
}

const Home = ({counter}) => {
	return (
		<div className="text-center">
            <SimpleCounter 
				thousandsDigit={calculateSeconds(counter, 1000)}
				hundredDigit={calculateSeconds(counter, 100)}
				tensDigit={calculateSeconds(counter, 10)}
				onesDigit={calculateSeconds(counter, 1)}
			/>
		</div>
		
	);
};

export default Home;