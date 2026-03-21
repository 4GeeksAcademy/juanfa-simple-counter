


const SimpleCounter = ({ onesDigit, tensDigit, hundredDigit, thousandsDigit }) => {

    return (
        <div className="container-fluid bg-black py-5 my-4 rounded-3 shadow-lg">
            <div className="d-flex justify-content-center align-items-center flex-wrap fs-1 fw-bold">
                

                <div className="digit-box mx-2 p-3 bg-dark rounded-3 border border-secondary shadow">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="white" className="bi bi-clock" viewBox="0 0 16 16">
                        <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
                    </svg>
                </div>

                <div className="digit-box mx-1 p-3 bg-dark rounded-3 border border-secondary shadow text-white">
                    {thousandsDigit}
                </div>
                <div className="digit-box mx-1 p-3 bg-dark rounded-3 border border-secondary shadow text-white">
                    {hundredDigit}
                </div>
                <div className="digit-box mx-1 p-3 bg-dark rounded-3 border border-secondary shadow text-white">
                    {tensDigit}
                </div>
                <div className="digit-box mx-1 p-3 bg-dark rounded-3 border border-secondary shadow text-white">
                    {onesDigit}
                </div>

            </div>
        </div>
    );
}

export default SimpleCounter;