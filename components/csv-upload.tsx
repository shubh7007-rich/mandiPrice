"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Upload, FileText, AlertCircle, CheckCircle, X } from "lucide-react"
import { MandiRecord } from "@/lib/mock-data"

interface CSVUploadProps {
  onDataUpload: (data: MandiRecord[]) => void
  onClose: () => void
}

export function CSVUpload({ onDataUpload, onClose }: CSVUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedData, setUploadedData] = useState<MandiRecord[]>([])
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const parseCSV = (csvText: string): MandiRecord[] => {
    const lines = csvText.split('\n')
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase())
    
    const records: MandiRecord[] = []
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim()
      if (!line) continue
      
      const values = line.split(',').map(v => v.trim().replace(/"/g, ''))
      
      if (values.length >= headers.length) {
        const record: any = {}
        headers.forEach((header, index) => {
          record[header] = values[index] || ""
        })
        
        // Map CSV columns to MandiRecord interface
        const mandiRecord: MandiRecord = {
          state: record.state || record.state_name || "",
          district: record.district || record.district_name || "",
          market: record.market || record.market_name || record.mandi || "",
          commodity: record.commodity || record.commodity_name || record.crop || "",
          variety: record.variety || record.variety_name || "Other",
          arrival_date: record.arrival_date || record.date || record.arrivaldate || "",
          min_price: record.min_price || record.minprice || record.min || "0",
          max_price: record.max_price || record.maxprice || record.max || "0",
          modal_price: record.modal_price || record.modalprice || record.modal || record.price || "0"
        }
        
        // Only add if we have essential data
        if (mandiRecord.state && mandiRecord.market && mandiRecord.commodity) {
          records.push(mandiRecord)
        }
      }
    }
    
    return records
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setError("")
    setSuccess("")

    try {
      // Check file type
      if (!file.name.toLowerCase().endsWith('.csv')) {
        throw new Error("Please upload a CSV file")
      }

      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        throw new Error("File size should be less than 10MB")
      }

      const text = await file.text()
      const parsedData = parseCSV(text)

      if (parsedData.length === 0) {
        throw new Error("No valid data found in CSV file. Please check the format.")
      }

      setUploadedData(parsedData)
      setSuccess(`Successfully parsed ${parsedData.length} records from CSV file`)
      
      // Auto-apply the data after 2 seconds
      setTimeout(() => {
        onDataUpload(parsedData)
        onClose()
      }, 2000)

    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to parse CSV file")
    } finally {
      setIsUploading(false)
    }
  }

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    const files = event.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (fileInputRef.current) {
        fileInputRef.current.files = files
        handleFileUpload({ target: { files } } as any)
      }
    }
  }

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Upload CSV Data</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-4">
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
            
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            
            <p className="text-sm text-gray-600 mb-2">
              Drag and drop your CSV file here, or
            </p>
            
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isUploading ? "Uploading..." : "Choose File"}
            </Button>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-800 mb-2">Expected CSV Format:</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Required columns:</strong> state, district, market, commodity</p>
              <p><strong>Optional columns:</strong> variety, grade, arrival_date, min_price, max_price, modal_price</p>
              <p><strong>Example:</strong></p>
              <code className="block bg-white p-2 rounded text-xs">
                state,district,market,commodity,variety,arrival_date,min_price,max_price,modal_price<br/>
                Maharashtra,Pune,Pune APMC,Apple,Red Delicious,15-01-2024,8000,12000,10000
              </code>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="text-red-500 h-5 w-5" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="text-green-500 h-5 w-5" />
              <p className="text-green-700 text-sm">{success}</p>
            </div>
          )}

          {uploadedData.length > 0 && (
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="text-blue-500 h-5 w-5" />
                <span className="text-blue-700 font-medium">Preview:</span>
              </div>
              <div className="text-sm text-blue-600">
                <p>Records found: {uploadedData.length}</p>
                <p>States: {[...new Set(uploadedData.map(r => r.state))].join(", ")}</p>
                <p>Crops: {[...new Set(uploadedData.map(r => r.commodity))].slice(0, 5).join(", ")}...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
