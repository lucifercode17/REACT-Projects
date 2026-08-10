import { useState } from 'react'
import { InputBox } from './Components'
import UseCurrencyInfo from './hooks/Usecurrency'
import './App.css'

function App() {
  const [amount,setamount] =useState(0);
  const[from,setfrom] = useState("usd");
  const[to,setto] = useState("inr");
  const[covertedAmount,setcovertedAmount] = useState(0);

  const currencyInfo = UseCurrencyInfo(from)
  const options = Object.keys(currencyInfo);

  const swap = () =>{
    setfrom(to)
    setto(from)
    setcovertedAmount(amount)
    setamount(covertedAmount)
    }

  const convert = () =>{
    setcovertedAmount(amount*currencyInfo[to])
  }
  const BackgroundImage ="https://images.pexels.com/photos/4737522/pexels-photo-4737522.jpeg";

  return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('${BackgroundImage}')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                           
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amount={amount}
                                currencyOption={options}
                                onCurrencyChange={(currency) => setfrom(currency)}
                                onAmountChange={(amount) => setamount(amount)}
                                selectCurrency={from}
                                
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                                
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={covertedAmount}
                                currencyOption={options}
                                onCurrencyChange={(currency) => setto(currency)}
                                onAmountChange={(amount) => setcovertedAmount(amount)}
                                selectCurrency={to}
                                amountDisble
                                
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert {from.toUpperCase()} to {to.toUpperCase()}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default App
