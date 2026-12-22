import {useState} from "react";
import LRUCache from "../components/lruCache";

const LRUCachePage = () => {

    const [cache] = useState(() => new LRUCache(3));//capacity of 3
    const [ key, setKey ,] = useState(""); // state to trigger re-render
    const [value , setValue] = useState(""); // state to trigger re-render
    const [size, setSize] = useState(0); // state to trigger re-render


    const [log, setLog] = useState<string[]>([]); // state to trigger re-render
    const addLog = (msg: string) => setLog((prev) => [msg, ...prev]);

    const handlePut = ()=>{
        if(!key) return;
        cache.put(key, value);
        setSize(cache.size());
        addLog(`put key : "${key}" value : "${value}"`);
        
    };


    const handleGet = ()=>{
        if(!key) return;
        const output = cache.get(key);
        addLog(`get("${key}") → ${output === null ? "null" : `"${output}"`}`);
    }

    return(
        <div style={{ padding: 40, fontFamily: "system-ui, sans-serif" }}>
       <h2>LRU Cache (capacity 3)</h2>

       <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input placeholder="key" value={key} onChange={(e) => setKey(e.target.value)} />
           <input placeholder="value" value={value} onChange={(e) => setValue(e.target.value)} />
           <button onClick={handlePut}>Put</button>
           <button onClick={handleGet}>Get</button>
        </div>


           <p>Size: {size}</p>

         <h3>Log</h3>
         <ul>
           {log.map((l, i) => (
             <li key={i}>{l}</li>
           ))}
         </ul>
       </div>
      
    )
}

export default LRUCachePage;