import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BackgroundPattern } from "@/components/background-pattern";
import { SearchBar } from "@/components/search-bar";
import { LoadingSpinner } from "@/components/loading-spinner";
import { EmptyState } from "@/components/empty-state";
import {
  FileText,
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  Download,
  Eye,
  FileIcon,
  File,
} from "lucide-react";
import type { DriveFolder, DriveFile } from "@shared/schema";

const API_KEY = "AIzaSyCDcthLGNPlbMr4AFzuK5tl0CMTzsQI9EI";
const ROOT_FOLDER_ID = "15_xiFeXu_vdIe2CYrjGaRCAho2OqhGvo";

const fileTypeIcons: Record<string, { icon: string; color: string }> = {
  "application/pdf": { icon: "PDF", color: "#DC3545" },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
    icon: "DOCX",
    color: "#2B579A",
  },
  "application/msword": {
    icon: "DOC",
    color: "#2B579A",
  },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
    icon: "XLSX",
    color: "#217346",
  },
  "application/vnd.ms-excel": {
    icon: "XLS",
    color: "#217346",
  },
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": {
    icon: "PPTX",
    color: "#D24726",
  },
  "application/vnd.ms-powerpoint": {
    icon: "PPT",
    color: "#D24726",
  },
  "text/plain": { icon: "TXT", color: "#6c757d" },
  "text/csv": { icon: "CSV", color: "#217346" },
};

interface FolderItemProps {
  folderId: string;
  level: number;
  expanded: Set<string>;
  toggleExpand: (id: string) => void;
  onSelectFolder: (folderId: string) => void;
  selectedFolderId: string | null;
}

function FolderItem({
  folderId,
  level,
  expanded,
  toggleExpand,
  onSelectFolder,
  selectedFolderId,
}: FolderItemProps) {
  const isExpanded = expanded.has(folderId);
  const isSelected = selectedFolderId === folderId;

  // Fetch subfolders for this specific folder when expanded
  const { data: subfolders = [], isLoading: subfoldersLoading } = useQuery<
    DriveFolder[]
  >({
    queryKey: ["subfolders", folderId],
    queryFn: async () => {
      if (!isExpanded) return [];

      const url = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents+and+mimeType='application/vnd.google-apps.folder'+and+trashed=false&key=${API_KEY}&fields=files(id,name,mimeType)`;
      const response = await fetch(url);
      const data = await response.json();
      return data.files || [];
    },
    enabled: isExpanded,
  });

  return (
    <div>
      <button
        onClick={() => {
          toggleExpand(folderId);
          onSelectFolder(folderId);
        }}
        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
          isSelected ? "bg-[#E69500]/30" : "hover:bg-white/10"
        }`}
        style={{ paddingLeft: `${12 + level * 16}px`, color: "#E3D095" }}
        data-testid={`folder-${folderId}`}
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
        {isExpanded ? (
          <FolderOpen className="w-5 h-5" style={{ color: "#E69500" }} />
        ) : (
          <Folder className="w-5 h-5" style={{ color: "#E69500" }} />
        )}
        <span className="font-medium text-sm truncate">
          {/* Folder name will be fetched separately */}
        </span>
      </button>

      {isExpanded && (
        <div>
          {subfoldersLoading ? (
            <div className="flex justify-center py-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            subfolders.map((subfolder) => (
              <FolderItem
                key={subfolder.id}
                folderId={subfolder.id}
                level={level + 1}
                expanded={expanded}
                toggleExpand={toggleExpand}
                onSelectFolder={onSelectFolder}
                selectedFolderId={selectedFolderId}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<DriveFile | null>(null);

  // Fetch root folders
  const { data: rootFolders = [], isLoading: foldersLoading } = useQuery<
    DriveFolder[]
  >({
    queryKey: ["rootFolders", ROOT_FOLDER_ID],
    queryFn: async () => {
      const url = `https://www.googleapis.com/drive/v3/files?q='${ROOT_FOLDER_ID}'+in+parents+and+mimeType='application/vnd.google-apps.folder'+and+trashed=false&key=${API_KEY}&fields=files(id,name,mimeType)`;
      const response = await fetch(url);
      const data = await response.json();
      return data.files || [];
    },
  });

  // Fetch files for selected folder
  const { data: files = [], isLoading: filesLoading } = useQuery<DriveFile[]>({
    queryKey: ["files", selectedFolderId],
    queryFn: async () => {
      if (!selectedFolderId) return [];

      const url = `https://www.googleapis.com/drive/v3/files?q='${selectedFolderId}'+in+parents+and+trashed=false&key=${API_KEY}&fields=files(id,name,mimeType,webContentLink,webViewLink,size,modifiedTime)`;
      const response = await fetch(url);
      const data = await response.json();
      return data.files || [];
    },
    enabled: !!selectedFolderId,
  });

  // Fetch folder name for display
  const { data: selectedFolderName = "Documents" } = useQuery<string>({
    queryKey: ["folderName", selectedFolderId],
    queryFn: async () => {
      if (!selectedFolderId) return "Documents";

      const url = `https://www.googleapis.com/drive/v3/files/${selectedFolderId}?key=${API_KEY}&fields=name`;
      const response = await fetch(url);
      const data = await response.json();
      return data.name || "Documents";
    },
    enabled: !!selectedFolderId,
  });

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expanded);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpanded(newExpanded);
  };

  const handleSelectFolder = (folderId: string) => {
    setSelectedFolderId(folderId);
    setSelectedFile(null);
  };

  // Filter document files only (exclude folders and other non-document types)
  const documentFiles = files.filter((file) => {
    const isDocument =
      file.mimeType?.includes("document") ||
      file.mimeType?.includes("spreadsheet") ||
      file.mimeType?.includes("presentation") ||
      file.mimeType === "application/pdf" ||
      file.mimeType === "text/plain" ||
      file.mimeType === "text/csv" ||
      file.name?.endsWith(".doc") ||
      file.name?.endsWith(".docx") ||
      file.name?.endsWith(".xls") ||
      file.name?.endsWith(".xlsx") ||
      file.name?.endsWith(".ppt") ||
      file.name?.endsWith(".pptx") ||
      file.name?.endsWith(".pdf") ||
      file.name?.endsWith(".txt") ||
      file.name?.endsWith(".csv");

    const matchesSearch = file.name
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());

    return isDocument && matchesSearch;
  });

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#1A1E32" }}
    >
      <BackgroundPattern />
      <Header title="DOCUMENT MANAGEMENT" showBack />

      <main className="flex-1 relative z-10 px-4 md:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <div
            className="rounded-3xl p-6 md:p-8"
            style={{
              background: "rgba(14, 33, 72, 0.85)",
              backdropFilter: "blur(25px)",
              border: "1px solid rgba(121, 101, 193, 0.4)",
              boxShadow: "0 12px 40px rgba(0, 0, 0, 0.3)",
            }}
          >
            <div
              className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8 pb-6 border-b-2"
              style={{ borderColor: "rgba(121, 101, 193, 0.4)" }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #E69500, #E69500CC)",
                  }}
                >
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h2
                  className="text-2xl md:text-3xl font-extrabold"
                  style={{
                    color: "#E3D095",
                    textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
                  }}
                  data-testid="text-documents-title"
                >
                  Document Management
                </h2>
              </div>
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search documents..."
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div
                className="rounded-xl p-4 lg:col-span-1 max-h-[600px] overflow-y-auto"
                style={{ background: "rgba(255, 255, 255, 0.05)" }}
              >
                <h3
                  className="font-semibold mb-4 flex items-center gap-2"
                  style={{ color: "#E3D095" }}
                >
                  <Folder className="w-5 h-5" style={{ color: "#E69500" }} />
                  Folders
                </h3>

                {foldersLoading ? (
                  <LoadingSpinner size="sm" />
                ) : rootFolders.length === 0 ? (
                  <p
                    className="text-sm text-center py-8"
                    style={{ color: "rgba(227, 208, 149, 0.6)" }}
                  >
                    No folders available
                  </p>
                ) : (
                  <div className="space-y-1">
                    {rootFolders.map((folder) => (
                      <FolderItem
                        key={folder.id}
                        folderId={folder.id}
                        level={0}
                        expanded={expanded}
                        toggleExpand={toggleExpand}
                        onSelectFolder={handleSelectFolder}
                        selectedFolderId={selectedFolderId}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div
                className="rounded-xl p-6 lg:col-span-2"
                style={{ background: "rgba(255, 255, 255, 0.05)" }}
              >
                {selectedFile ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-16 h-16 rounded-xl flex items-center justify-center text-lg font-bold text-white"
                        style={{
                          background:
                            fileTypeIcons[selectedFile.mimeType]?.color ||
                            "#6c757d",
                        }}
                      >
                        {(
                          fileTypeIcons[selectedFile.mimeType]?.icon || "FILE"
                        ).slice(0, 4)}
                      </div>
                      <div className="flex-1">
                        <h3
                          className="text-xl font-bold mb-1"
                          style={{ color: "#E3D095" }}
                          data-testid="text-file-name"
                        >
                          {selectedFile.name}
                        </h3>
                        <p
                          className="text-sm"
                          style={{ color: "rgba(227, 208, 149, 0.7)" }}
                        >
                          {selectedFile.mimeType}
                        </p>
                      </div>
                    </div>

                    <div
                      className="grid grid-cols-2 gap-4 p-4 rounded-xl"
                      style={{ background: "rgba(121, 101, 193, 0.1)" }}
                    >
                      <div>
                        <p
                          className="text-xs mb-1"
                          style={{ color: "rgba(227, 208, 149, 0.6)" }}
                        >
                          Size
                        </p>
                        <p
                          className="font-semibold"
                          style={{ color: "#E3D095" }}
                        >
                          {selectedFile.size
                            ? `${(parseInt(selectedFile.size) / 1024).toFixed(2)} KB`
                            : "Unknown"}
                        </p>
                      </div>
                      <div>
                        <p
                          className="text-xs mb-1"
                          style={{ color: "rgba(227, 208, 149, 0.6)" }}
                        >
                          Modified
                        </p>
                        <p
                          className="font-semibold"
                          style={{ color: "#E3D095" }}
                        >
                          {selectedFile.modifiedTime
                            ? new Date(
                                selectedFile.modifiedTime,
                              ).toLocaleDateString()
                            : "Unknown"}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      {selectedFile.webViewLink && (
                        <a
                          href={selectedFile.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors"
                          style={{ background: "#E69500", color: "white" }}
                          data-testid="button-view-file"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </a>
                      )}
                      {selectedFile.webContentLink && (
                        <a
                          href={selectedFile.webContentLink}
                          download
                          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors"
                          style={{
                            background: "rgba(255, 255, 255, 0.1)",
                            color: "#E3D095",
                          }}
                          data-testid="button-download-file"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </a>
                      )}
                    </div>
                  </div>
                ) : selectedFolderId ? (
                  <div>
                    <div className="mb-6">
                      <h3
                        className="text-xl font-bold mb-2 flex items-center gap-2"
                        style={{ color: "#E3D095" }}
                      >
                        <FolderOpen
                          className="w-5 h-5"
                          style={{ color: "#E69500" }}
                        />
                        {selectedFolderName}
                      </h3>
                      <p
                        className="text-sm"
                        style={{ color: "rgba(227, 208, 149, 0.7)" }}
                      >
                        {documentFiles.length} document
                        {documentFiles.length !== 1 ? "s" : ""}
                      </p>
                    </div>

                    {filesLoading ? (
                      <div className="flex justify-center py-8">
                        <LoadingSpinner />
                      </div>
                    ) : documentFiles.length === 0 ? (
                      <EmptyState
                        icon={File}
                        title="No documents found"
                        description={
                          searchQuery
                            ? "No documents match your search criteria."
                            : "This folder contains no documents."
                        }
                      />
                    ) : (
                      <div className="space-y-3 max-h-[500px] overflow-y-auto">
                        {documentFiles.map((file) => {
                          const fileType = fileTypeIcons[file.mimeType] || {
                            icon: "FILE",
                            color: "#6c757d",
                          };

                          return (
                            <div
                              key={file.id}
                              className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                              onClick={() => setSelectedFile(file)}
                              style={{
                                border: "1px solid rgba(121, 101, 193, 0.2)",
                              }}
                            >
                              <div
                                className="w-10 h-10 rounded flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                                style={{ background: fileType.color }}
                              >
                                {fileType.icon.slice(0, 4)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p
                                  className="font-medium truncate"
                                  style={{ color: "#E3D095" }}
                                >
                                  {file.name}
                                </p>
                                <div className="flex items-center gap-2 text-xs mt-1">
                                  <span
                                    style={{
                                      color: "rgba(227, 208, 149, 0.6)",
                                    }}
                                  >
                                    {fileType.icon}
                                  </span>
                                  <span
                                    style={{
                                      color: "rgba(227, 208, 149, 0.4)",
                                    }}
                                  >
                                    •
                                  </span>
                                  <span
                                    style={{
                                      color: "rgba(227, 208, 149, 0.6)",
                                    }}
                                  >
                                    {file.size
                                      ? `${(parseInt(file.size) / 1024).toFixed(1)} KB`
                                      : "Unknown"}
                                  </span>
                                </div>
                              </div>
                              <div
                                className="text-xs"
                                style={{ color: "rgba(227, 208, 149, 0.6)" }}
                              >
                                {file.modifiedTime
                                  ? new Date(
                                      file.modifiedTime,
                                    ).toLocaleDateString()
                                  : "Unknown"}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <EmptyState
                    icon={Folder}
                    title="Select a folder"
                    description="Choose a folder from the folder tree to view its documents."
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
