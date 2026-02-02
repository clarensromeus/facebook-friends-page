import CalcButton from "./component/CalcButton"

import { useState, useEffect } from "react"

export default function App() {
  const [input, setInput] = useState<string>("0")
  const [history, setHistory] = useState<string>("")

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      e.preventDefault()

      if (e.key >= "0" && e.key <= "9") {
        handleClick(e.key)
      } else if (["+", "-", "*", "/"].includes(e.key)) {
        handleClick(e.key)
      } else if (e.key === "." || e.key === ",") {
        handleClick(".")
      } else if (e.key === "Enter" || e.key === "=") {
        calculate()
      } else if (e.key === "Backspace") {
        backspace()
      } else if (e.key === "Escape" || e.key.toLowerCase() === "c") {
        clear()
      } else if (e.key === "(" || e.key === ")") {
        handleClick(e.key)
      } else if (e.key === "%") {
        percentage()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [input])

  const handleClick = (value: string) => {
    if (input === "0" && value !== ".") {
      setInput(value)
    } else if (input === "Error") {
      setInput(value)
    } else {
      setInput(prev => prev + value)
    }
  }

  const clear = () => {
    setInput("0")
    setHistory("")
  }

  const backspace = () => {
    if (input.length === 1 || input === "Error") {
      setInput("0")
    } else {
      setInput(prev => prev.slice(0, -1))
    }
  }

  const toggleSign = () => {
    if (input === "0" || input === "Error") return

    if (input.startsWith("-")) {
      setInput(input.slice(1))
    } else {
      setInput("-" + input)
    }
  }

  const percentage = () => {
    try {
      const result = Function(`"use strict"; return (${input})`)()
      setInput(String(result / 100))
    } catch {
      setInput("Error")
    }
  }

  const calculate = () => {
    try {
      const result = Function(`"use strict"; return (${input})`)()
      setHistory(input)
      setInput(String(result))
    } catch {
      setInput("Error")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="w-full max-w-sm relative z-10">
        {/* Calculator Card */}
        <div
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 
          rounded-3xl p-6 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500"
          style={{ animation: "glow 3s ease-in-out infinite" }}
        >
          {/* Display */}
          <div className="space-y-2 mb-6">
            {/* History */}
            {history && (
              <div className="text-right text-white/50 text-sm font-light px-5 h-6 overflow-hidden">
                {history}
              </div>
            )}

            {/* Main Display */}
            <div className="bg-gradient-to-br from-black/40 to-black/20 rounded-2xl p-5 text-right 
            border border-white/10 shadow-inner">
              <div className="text-white text-5xl font-light tracking-wide overflow-x-auto 
              scrollbar-hide min-h-[60px] flex items-center justify-end">
                {input}
              </div>
            </div>
          </div>

          {/* Buttons Grid */}
          <div className="grid grid-cols-4 gap-3">
            {/* Row 1 */}
            <CalcButton onClick={clear} variant="action" className="col-span-1">
              AC
            </CalcButton>
            <CalcButton onClick={backspace} variant="action">
              ⌫
            </CalcButton>
            <CalcButton onClick={percentage} variant="operator">
              %
            </CalcButton>
            <CalcButton onClick={() => handleClick("/")} variant="operator">
              ÷
            </CalcButton>

            {/* Row 2 */}
            <CalcButton onClick={() => handleClick("7")}>7</CalcButton>
            <CalcButton onClick={() => handleClick("8")}>8</CalcButton>
            <CalcButton onClick={() => handleClick("9")}>9</CalcButton>
            <CalcButton onClick={() => handleClick("*")} variant="operator">
              ×
            </CalcButton>

            {/* Row 3 */}
            <CalcButton onClick={() => handleClick("4")}>4</CalcButton>
            <CalcButton onClick={() => handleClick("5")}>5</CalcButton>
            <CalcButton onClick={() => handleClick("6")}>6</CalcButton>
            <CalcButton onClick={() => handleClick("-")} variant="operator">
              −
            </CalcButton>

            {/* Row 4 */}
            <CalcButton onClick={() => handleClick("1")}>1</CalcButton>
            <CalcButton onClick={() => handleClick("2")}>2</CalcButton>
            <CalcButton onClick={() => handleClick("3")}>3</CalcButton>
            <CalcButton onClick={() => handleClick("+")} variant="operator">
              +
            </CalcButton>

            {/* Row 5 */}
            <CalcButton onClick={toggleSign} variant="operator">
              +/−
            </CalcButton>
            <CalcButton onClick={() => handleClick("0")}>0</CalcButton>
            <CalcButton onClick={() => handleClick(".")}>.</CalcButton>
            <CalcButton onClick={calculate} variant="equals">
              =
            </CalcButton>
          </div>

          {/* Footer hint */}
          <div className="mt-4 text-center text-white/30 text-xs font-light">
            Keyboard supported • Press ESC to clear
          </div>
        </div>

        {/* Branding */}
        <div className="mt-6 text-center">
          <p className="text-white/40 text-sm font-light">Modern Calculator</p>
        </div>
      </div>
    </div>
  )
}
