import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Eye,
  EyeOff,
  Loader2,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import type {
  BookingInquiry,
  MenuItem,
  Service,
  Testimonial,
} from "../backend";
import { ExternalBlob } from "../backend";
import { useActor } from "../hooks/useActor";

type BackendActor = import("../backend").backendInterface;

// ─── Login Prompt ─────────────────────────────────────────────────────────────
function LoginPrompt({ onLoginSuccess }: { onLoginSuccess: (actor: BackendActor) => void }) {
  const { actor } = useActor();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Connecting to backend, please try again.");
      return;
    }
    setLoading(true);
    try {
      const success = await actor.adminLogin(email, password);
      if (success) {
        toast.success("Welcome back!");
        onLoginSuccess(actor);
      } else {
        toast.error("Invalid email or password.");
      }
    } catch {
      toast.error("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md px-6"
      >
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl font-bold text-deep-brown mb-2">
            Admin Panel
          </h1>
          <p className="font-sans text-muted-foreground">
            Sign in to manage your website content.
          </p>
        </div>
        <form
          onSubmit={handleLogin}
          className="bg-card border border-tan-border rounded-2xl p-8 shadow-lg space-y-5"
        >
          <div className="space-y-1">
            <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
              Email
            </Label>
            <Input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-ocid="admin.email_input"
            />
          </div>
          <div className="space-y-1">
            <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
              Password
            </Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                data-ocid="admin.password_input"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                data-ocid="admin.toggle_password"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-gold hover:bg-amber-gold/90 text-white font-sans font-bold uppercase tracking-widest"
            data-ocid="admin.primary_button"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing In...
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-4 w-4" /> Sign In
              </>
            )}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Menu Tab ────────────────────────────────────────────────────────────────
function MenuTab({ actor }: { actor: BackendActor }) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<MenuItem>({
    name: "",
    description: "",
    category: "",
    price: 0,
  });

  const load = useCallback(async () => {
    try {
      const data = await actor.getAllMenuItems();
      setItems(data);
    } catch {
      toast.error("Failed to load menu items");
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    load();
  }, [load]);

  const openAdd = () => {
    setEditIndex(null);
    setForm({ name: "", description: "", category: "", price: 0 });
    setDialogOpen(true);
  };

  const openEdit = (item: MenuItem, idx: number) => {
    setEditIndex(idx);
    setForm({ ...item });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editIndex !== null) {
        await actor.updateMenuItem(BigInt(editIndex), form);
        toast.success("Menu item updated");
      } else {
        await actor.addMenuItem(form);
        toast.success("Menu item added");
      }
      setDialogOpen(false);
      load();
    } catch {
      toast.error("Failed to save menu item");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (idx: number) => {
    if (!confirm("Delete this menu item?")) return;
    try {
      await actor.deleteMenuItem(BigInt(idx));
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (loading)
    return (
      <div
        className="flex justify-center py-12"
        data-ocid="menu_tab.loading_state"
      >
        <Loader2 className="animate-spin text-amber-gold" size={28} />
      </div>
    );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl font-bold text-deep-brown">
          Menu Items ({items.length})
        </h2>
        <Button
          onClick={openAdd}
          className="bg-amber-gold hover:bg-amber-gold/90 text-white"
          data-ocid="menu_tab.open_modal_button"
        >
          <Plus size={16} className="mr-2" /> Add Item
        </Button>
      </div>

      {items.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="menu_tab.empty_state"
        >
          <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
          <p>No menu items yet. Add your first item!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.name}
              className="flex items-center justify-between bg-card border border-tan-border rounded-lg p-4"
              data-ocid={`menu_tab.item.${idx + 1}`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <span className="font-serif font-bold text-deep-brown">
                    {item.name}
                  </span>
                  <Badge
                    variant="secondary"
                    className="text-xs bg-amber-gold/10 text-amber-gold border-0"
                  >
                    {item.category}
                  </Badge>
                  <span className="font-sans font-bold text-amber-gold text-sm">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <p className="font-sans text-sm text-muted-foreground mt-1 truncate">
                  {item.description}
                </p>
              </div>
              <div className="flex gap-2 ml-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => openEdit(item, idx)}
                  data-ocid={`menu_tab.edit_button.${idx + 1}`}
                >
                  <Pencil size={15} className="text-muted-foreground" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(idx)}
                  data-ocid={`menu_tab.delete_button.${idx + 1}`}
                >
                  <Trash2 size={15} className="text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="bg-card border-tan-border"
          data-ocid="menu_tab.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-serif text-deep-brown">
              {editIndex !== null ? "Edit" : "Add"} Menu Item
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Name
              </Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                data-ocid="menu_tab.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Description
              </Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                data-ocid="menu_tab.textarea"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                  Category
                </Label>
                <Input
                  value={form.category}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, category: e.target.value }))
                  }
                  data-ocid="menu_tab.input"
                />
              </div>
              <div className="space-y-1">
                <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                  Price ($)
                </Label>
                <Input
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      price: Number.parseFloat(e.target.value) || 0,
                    }))
                  }
                  data-ocid="menu_tab.input"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="menu_tab.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="bg-amber-gold hover:bg-amber-gold/90 text-white"
              data-ocid="menu_tab.save_button"
            >
              {saving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}{" "}
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Services Tab ─────────────────────────────────────────────────────────────
function ServicesTab({ actor }: { actor: BackendActor }) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "",
    icon: "",
    description: "",
    orderStr: "0",
  });

  const load = useCallback(async () => {
    try {
      const data = await actor.getAllServices();
      setServices(data);
    } catch {
      toast.error("Failed to load services");
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    load();
  }, [load]);

  const openAdd = () => {
    setEditIndex(null);
    setForm({
      title: "",
      icon: "utensils",
      description: "",
      orderStr: String(services.length + 1),
    });
    setDialogOpen(true);
  };

  const openEdit = (svc: Service, idx: number) => {
    setEditIndex(idx);
    setForm({
      title: svc.title,
      icon: svc.icon,
      description: svc.description,
      orderStr: String(svc.order),
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const payload: Service = {
      title: form.title,
      icon: form.icon,
      description: form.description,
      order: BigInt(Number.parseInt(form.orderStr) || 0),
    };
    try {
      if (editIndex !== null) {
        await actor.updateService(BigInt(editIndex), payload);
        toast.success("Service updated");
      } else {
        await actor.addService(payload);
        toast.success("Service added");
      }
      setDialogOpen(false);
      load();
    } catch {
      toast.error("Failed to save service");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (idx: number) => {
    if (!confirm("Delete this service?")) return;
    try {
      await actor.deleteService(BigInt(idx));
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (loading)
    return (
      <div
        className="flex justify-center py-12"
        data-ocid="services_tab.loading_state"
      >
        <Loader2 className="animate-spin text-amber-gold" size={28} />
      </div>
    );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl font-bold text-deep-brown">
          Services ({services.length})
        </h2>
        <Button
          onClick={openAdd}
          className="bg-amber-gold hover:bg-amber-gold/90 text-white"
          data-ocid="services_tab.open_modal_button"
        >
          <Plus size={16} className="mr-2" /> Add Service
        </Button>
      </div>

      {services.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="services_tab.empty_state"
        >
          <p>No services yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {services.map((svc, idx) => (
            <div
              key={svc.title}
              className="flex items-center justify-between bg-card border border-tan-border rounded-lg p-4"
              data-ocid={`services_tab.item.${idx + 1}`}
            >
              <div>
                <span className="font-serif font-bold text-deep-brown">
                  {svc.title}
                </span>
                <p className="font-sans text-sm text-muted-foreground mt-0.5 line-clamp-1">
                  {svc.description}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => openEdit(svc, idx)}
                  data-ocid={`services_tab.edit_button.${idx + 1}`}
                >
                  <Pencil size={15} className="text-muted-foreground" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(idx)}
                  data-ocid={`services_tab.delete_button.${idx + 1}`}
                >
                  <Trash2 size={15} className="text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="bg-card border-tan-border"
          data-ocid="services_tab.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-serif text-deep-brown">
              {editIndex !== null ? "Edit" : "Add"} Service
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Title
              </Label>
              <Input
                value={form.title}
                onChange={(e) =>
                  setForm((p) => ({ ...p, title: e.target.value }))
                }
                data-ocid="services_tab.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Icon (briefcase, heart, star, sun)
              </Label>
              <Input
                value={form.icon}
                onChange={(e) =>
                  setForm((p) => ({ ...p, icon: e.target.value }))
                }
                data-ocid="services_tab.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Description
              </Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                data-ocid="services_tab.textarea"
              />
            </div>
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Display Order
              </Label>
              <Input
                type="number"
                value={form.orderStr}
                onChange={(e) =>
                  setForm((p) => ({ ...p, orderStr: e.target.value }))
                }
                data-ocid="services_tab.input"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="services_tab.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="bg-amber-gold hover:bg-amber-gold/90 text-white"
              data-ocid="services_tab.save_button"
            >
              {saving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}{" "}
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Gallery Tab ──────────────────────────────────────────────────────────────
function GalleryTab({ actor }: { actor: BackendActor }) {
  const [photos, setPhotos] = useState<
    Array<{ caption: string; url: string; order: bigint }>
  >([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [caption, setCaption] = useState("");
  const [orderStr, setOrderStr] = useState("0");
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const load = useCallback(async () => {
    try {
      const data = await actor.getAllPhotos();
      setPhotos(
        data.map((p) => ({
          caption: p.caption,
          url: p.image.getDirectURL(),
          order: p.order,
        })),
      );
    } catch {
      toast.error("Failed to load gallery");
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    load();
  }, [load]);

  const openAdd = () => {
    setEditIndex(null);
    setCaption("");
    setOrderStr(String(photos.length + 1));
    setFile(null);
    setUploadProgress(0);
    setDialogOpen(true);
  };

  const openEdit = (idx: number) => {
    setEditIndex(idx);
    setCaption(photos[idx].caption);
    setOrderStr(String(photos[idx].order));
    setFile(null);
    setUploadProgress(0);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      let blob: ExternalBlob;
      if (file) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
          setUploadProgress(pct),
        );
      } else if (editIndex !== null) {
        const existing = await actor.getAllPhotos();
        blob = existing[editIndex].image;
      } else {
        toast.error("Please select an image");
        setSaving(false);
        return;
      }

      const payload = {
        caption,
        order: BigInt(Number.parseInt(orderStr) || 0),
        image: blob,
      };

      if (editIndex !== null) {
        await actor.updatePhoto(BigInt(editIndex), payload);
        toast.success("Photo updated");
      } else {
        await actor.addPhoto(payload);
        toast.success("Photo added");
      }
      setDialogOpen(false);
      load();
    } catch {
      toast.error("Failed to save photo");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (idx: number) => {
    if (!confirm("Delete this photo?")) return;
    try {
      await actor.deletePhoto(BigInt(idx));
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (loading)
    return (
      <div
        className="flex justify-center py-12"
        data-ocid="gallery_tab.loading_state"
      >
        <Loader2 className="animate-spin text-amber-gold" size={28} />
      </div>
    );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl font-bold text-deep-brown">
          Gallery Photos ({photos.length})
        </h2>
        <Button
          onClick={openAdd}
          className="bg-amber-gold hover:bg-amber-gold/90 text-white"
          data-ocid="gallery_tab.open_modal_button"
        >
          <Plus size={16} className="mr-2" /> Add Photo
        </Button>
      </div>

      {photos.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="gallery_tab.empty_state"
        >
          <p>No photos yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo, idx) => (
            <div
              key={photo.caption}
              className="relative group rounded-lg overflow-hidden border border-tan-border"
              data-ocid={`gallery_tab.item.${idx + 1}`}
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-32 object-cover"
              />
              <div className="p-2">
                <p className="font-sans text-xs text-muted-foreground truncate">
                  {photo.caption}
                </p>
              </div>
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-7 w-7"
                  onClick={() => openEdit(idx)}
                  data-ocid={`gallery_tab.edit_button.${idx + 1}`}
                >
                  <Pencil size={12} />
                </Button>
                <Button
                  size="icon"
                  variant="destructive"
                  className="h-7 w-7"
                  onClick={() => handleDelete(idx)}
                  data-ocid={`gallery_tab.delete_button.${idx + 1}`}
                >
                  <Trash2 size={12} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="bg-card border-tan-border"
          data-ocid="gallery_tab.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-serif text-deep-brown">
              {editIndex !== null ? "Edit" : "Add"} Photo
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Caption
              </Label>
              <Input
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                data-ocid="gallery_tab.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Display Order
              </Label>
              <Input
                type="number"
                value={orderStr}
                onChange={(e) => setOrderStr(e.target.value)}
                data-ocid="gallery_tab.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                {editIndex !== null ? "Replace Image (optional)" : "Image File"}
              </Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="cursor-pointer"
                data-ocid="gallery_tab.upload_button"
              />
            </div>
            {saving && uploadProgress > 0 && (
              <div className="space-y-1">
                <p className="font-sans text-xs text-muted-foreground">
                  Uploading: {uploadProgress}%
                </p>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-gold rounded-full transition-all"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="gallery_tab.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="bg-amber-gold hover:bg-amber-gold/90 text-white"
              data-ocid="gallery_tab.save_button"
            >
              {saving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}{" "}
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Testimonials Tab ─────────────────────────────────────────────────────────
function TestimonialsTab({ actor }: { actor: BackendActor }) {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    authorName: "",
    authorRole: "",
    quote: "",
    ratingStr: "5",
  });

  const load = useCallback(async () => {
    try {
      const data = await actor.getAllTestimonials();
      setItems(data);
    } catch {
      toast.error("Failed to load testimonials");
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    load();
  }, [load]);

  const openAdd = () => {
    setEditIndex(null);
    setForm({ authorName: "", authorRole: "", quote: "", ratingStr: "5" });
    setDialogOpen(true);
  };

  const openEdit = (t: Testimonial, idx: number) => {
    setEditIndex(idx);
    setForm({
      authorName: t.authorName,
      authorRole: t.authorRole,
      quote: t.quote,
      ratingStr: String(t.rating),
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const payload: Testimonial = {
      authorName: form.authorName,
      authorRole: form.authorRole,
      quote: form.quote,
      rating: BigInt(Number.parseInt(form.ratingStr) || 5),
    };
    try {
      if (editIndex !== null) {
        await actor.updateTestimonial(BigInt(editIndex), payload);
        toast.success("Testimonial updated");
      } else {
        await actor.addTestimonial(payload);
        toast.success("Testimonial added");
      }
      setDialogOpen(false);
      load();
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (idx: number) => {
    if (!confirm("Delete this testimonial?")) return;
    try {
      await actor.deleteTestimonial(BigInt(idx));
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (loading)
    return (
      <div
        className="flex justify-center py-12"
        data-ocid="testimonials_tab.loading_state"
      >
        <Loader2 className="animate-spin text-amber-gold" size={28} />
      </div>
    );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl font-bold text-deep-brown">
          Testimonials ({items.length})
        </h2>
        <Button
          onClick={openAdd}
          className="bg-amber-gold hover:bg-amber-gold/90 text-white"
          data-ocid="testimonials_tab.open_modal_button"
        >
          <Plus size={16} className="mr-2" /> Add Testimonial
        </Button>
      </div>

      {items.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="testimonials_tab.empty_state"
        >
          <p>No testimonials yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((t, idx) => (
            <div
              key={t.authorName}
              className="flex items-start justify-between bg-card border border-tan-border rounded-lg p-4"
              data-ocid={`testimonials_tab.item.${idx + 1}`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-serif font-bold text-deep-brown text-sm">
                    {t.authorName}
                  </span>
                  <span className="font-sans text-xs text-muted-foreground">
                    — {t.authorRole}
                  </span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].slice(0, Number(t.rating)).map((n) => (
                      <Star
                        key={n}
                        size={12}
                        className="fill-amber-gold text-amber-gold"
                      />
                    ))}
                  </div>
                </div>
                <p className="font-sans text-sm text-muted-foreground line-clamp-2">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="flex gap-2 ml-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => openEdit(t, idx)}
                  data-ocid={`testimonials_tab.edit_button.${idx + 1}`}
                >
                  <Pencil size={15} className="text-muted-foreground" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(idx)}
                  data-ocid={`testimonials_tab.delete_button.${idx + 1}`}
                >
                  <Trash2 size={15} className="text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="bg-card border-tan-border"
          data-ocid="testimonials_tab.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-serif text-deep-brown">
              {editIndex !== null ? "Edit" : "Add"} Testimonial
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                  Author Name
                </Label>
                <Input
                  value={form.authorName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, authorName: e.target.value }))
                  }
                  data-ocid="testimonials_tab.input"
                />
              </div>
              <div className="space-y-1">
                <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                  Author Role
                </Label>
                <Input
                  value={form.authorRole}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, authorRole: e.target.value }))
                  }
                  data-ocid="testimonials_tab.input"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Quote
              </Label>
              <Textarea
                rows={3}
                value={form.quote}
                onChange={(e) =>
                  setForm((p) => ({ ...p, quote: e.target.value }))
                }
                data-ocid="testimonials_tab.textarea"
              />
            </div>
            <div className="space-y-1">
              <Label className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Rating (1–5)
              </Label>
              <Input
                type="number"
                min="1"
                max="5"
                value={form.ratingStr}
                onChange={(e) =>
                  setForm((p) => ({ ...p, ratingStr: e.target.value }))
                }
                data-ocid="testimonials_tab.input"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="testimonials_tab.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="bg-amber-gold hover:bg-amber-gold/90 text-white"
              data-ocid="testimonials_tab.save_button"
            >
              {saving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}{" "}
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Bookings Tab ─────────────────────────────────────────────────────────────
function BookingsTab({ actor }: { actor: BackendActor }) {
  const [bookings, setBookings] = useState<BookingInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await actor.getAllBookingInquiries();
      setBookings(data);
    } catch {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading)
    return (
      <div
        className="flex justify-center py-12"
        data-ocid="bookings_tab.loading_state"
      >
        <Loader2 className="animate-spin text-amber-gold" size={28} />
      </div>
    );

  return (
    <div>
      <h2 className="font-serif text-2xl font-bold text-deep-brown mb-6">
        Booking Inquiries ({bookings.length})
      </h2>

      {bookings.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="bookings_tab.empty_state"
        >
          <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
          <p>No booking inquiries yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b, idx) => (
            <div
              key={`${b.email}-${idx}`}
              className="bg-card border border-tan-border rounded-lg p-5"
              data-ocid={`bookings_tab.item.${idx + 1}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <span className="font-serif font-bold text-deep-brown text-lg">
                    {b.name}
                  </span>
                  <span className="ml-3 font-sans text-sm text-muted-foreground">
                    {b.email}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-amber-gold/10 text-amber-gold border-0"
                  >
                    {b.eventDate}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-muted text-muted-foreground border-0"
                  >
                    {String(b.guestCount)} guests
                  </Badge>
                </div>
              </div>
              {b.message && (
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {b.message}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Admin Page ───────────────────────────────────────────────────────────
export default function Admin() {
  const { actor, isFetching } = useActor();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInActor, setLoggedInActor] = useState<BackendActor | null>(null);

  const handleLoginSuccess = useCallback((authenticatedActor: BackendActor) => {
    setLoggedInActor(authenticatedActor);
    setIsLoggedIn(true);
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setLoggedInActor(null);
    toast.success("Signed out successfully.");
  }, []);

  // Show login form if not logged in
  if (!isLoggedIn) {
    return <LoginPrompt onLoginSuccess={handleLoginSuccess} />;
  }

  // Actor loading
  if (isFetching || !loggedInActor) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-background"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="animate-spin text-amber-gold" size={32} />
      </div>
    );
  }

  // Admin panel
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-tan-border bg-card">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="font-serif text-xl font-bold text-amber-gold"
            >
              Senthil Andavar Catering
            </a>
            <span className="font-sans text-xs text-muted-foreground bg-muted px-2 py-1 rounded uppercase tracking-widest">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-sans text-sm text-muted-foreground">
              marvelharish17@gmail.com
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-tan-border"
              data-ocid="admin.secondary_button"
            >
              <LogOut size={14} className="mr-1" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Tabs defaultValue="menu">
            <TabsList className="mb-8 bg-muted" data-ocid="admin.tab">
              <TabsTrigger
                value="menu"
                className="font-sans uppercase tracking-widest text-xs"
                data-ocid="admin.tab"
              >
                Menu
              </TabsTrigger>
              <TabsTrigger
                value="services"
                className="font-sans uppercase tracking-widest text-xs"
                data-ocid="admin.tab"
              >
                Services
              </TabsTrigger>
              <TabsTrigger
                value="gallery"
                className="font-sans uppercase tracking-widest text-xs"
                data-ocid="admin.tab"
              >
                Gallery
              </TabsTrigger>
              <TabsTrigger
                value="testimonials"
                className="font-sans uppercase tracking-widest text-xs"
                data-ocid="admin.tab"
              >
                Testimonials
              </TabsTrigger>
              <TabsTrigger
                value="bookings"
                className="font-sans uppercase tracking-widest text-xs"
                data-ocid="admin.tab"
              >
                Bookings
              </TabsTrigger>
            </TabsList>
            <TabsContent value="menu">
              <MenuTab actor={loggedInActor} />
            </TabsContent>
            <TabsContent value="services">
              <ServicesTab actor={loggedInActor} />
            </TabsContent>
            <TabsContent value="gallery">
              <GalleryTab actor={loggedInActor} />
            </TabsContent>
            <TabsContent value="testimonials">
              <TestimonialsTab actor={loggedInActor} />
            </TabsContent>
            <TabsContent value="bookings">
              <BookingsTab actor={loggedInActor} />
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}
