/// <reference types="web-bluetooth" />
import { useState, useCallback, useRef } from 'react';

export interface SensorData {
  db: number;
  vibration: number;
  semg: number;
  raw_semg: number;
  timestamp: number;
}

const SERVICE_UUID = "6e400001-b5a3-f393-e0a9-e50e24dcca9e";
const CHARACTERISTIC_UUID = "6e400003-b5a3-f393-e0a9-e50e24dcca9e";

export const useBle = () => {
  const [device, setDevice] = useState<BluetoothDevice | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [data, setData] = useState<SensorData>({ db: 0, vibration: 0, semg: 0, raw_semg: 0, timestamp: 0 });
  const [error, setError] = useState<string | null>(null);
  
  const characteristicRef = useRef<BluetoothRemoteGATTCharacteristic | null>(null);

  const disconnect = useCallback(async () => {
    if (device?.gatt?.connected) {
      device.gatt.disconnect();
    }
    setDevice(null);
    setIsConnected(false);
    characteristicRef.current = null;
  }, [device]);

  const connect = useCallback(async () => {
    try {
      setError(null);
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ services: [SERVICE_UUID] }],
        optionalServices: [SERVICE_UUID]
      });

      setDevice(device);
      
      const server = await device.gatt?.connect();
      const service = await server?.getPrimaryService(SERVICE_UUID);
      const characteristic = await service?.getCharacteristic(CHARACTERISTIC_UUID);

      if (characteristic) {
        characteristicRef.current = characteristic;
        await characteristic.startNotifications();
        
        characteristic.addEventListener('characteristicvaluechanged', (event: any) => {
          const value = event.target.value;
          const decoder = new TextDecoder('utf-8');
          const csvStr = decoder.decode(value);
          const parts = csvStr.trim().split(',');
          
          if (parts.length >= 3) {
            setData({
              db: parseFloat(parts[0]) || 0,
              vibration: parseFloat(parts[1]) || 0,
              semg: parseFloat(parts[2]) || 0,
              raw_semg: parts[3] ? parseFloat(parts[3]) : 0,
              timestamp: Date.now()
            });
          }
        });

        setIsConnected(true);
        device.addEventListener('gattserverdisconnected', () => {
          setIsConnected(false);
          setDevice(null);
        });
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect");
    }
  }, []);

  return { connect, disconnect, isConnected, data, error, device };
};
