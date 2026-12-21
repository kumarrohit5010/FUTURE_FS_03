import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Check, CircleAlert, Coffee, Inbox, LogOut, MessageSquareText,
  KeyRound, Plus, RefreshCw, ShieldAlert, Trash2, UtensilsCrossed,
  UserRound, Users, X,
} from "lucide-react";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const categories = ["Coffee", "Tea", "Cold Drinks", "Breakfast", "Desserts", "Snacks"];
const emptyItem = {
  name: "", description: "", price: "", category: "Coffee", image: "",
  isAvailable: true, isFeatured: false,
};

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-NP", { day: "numeric", month: "short", year: "numeric" });
}

function Dashboard() {
  const navigate = useNavigate();
  const { admin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [reservations, setReservations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [itemForm, setItemForm] = useState(emptyItem);
  const [editingId, setEditingId] = useState("");
  const [savingItem, setSavingItem] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deletingItem, setDeletingItem] = useState(false);
  const [adminDeleteOpen, setAdminDeleteOpen] = useState(false);
  const [adminDeletePassword, setAdminDeletePassword] = useState("");
  const [adminDeleteError, setAdminDeleteError] = useState("");
  const [deletingAdmin, setDeletingAdmin] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [reservationResponse, messageResponse, menuResponse] = await Promise.all([
        API.get("/reservations"),
        API.get("/messages"),
        API.get("/menu"),
      ]);
      setReservations(reservationResponse.data.reservations || []);
      setMessages(messageResponse.data.messages || []);
      setMenuItems(menuResponse.data.menu || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (admin) loadData();
  }, [admin, loadData]);

  useEffect(() => {
    if ((!itemToDelete && !adminDeleteOpen) || deletingItem || deletingAdmin) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setItemToDelete(null);
        setAdminDeleteOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [itemToDelete, deletingItem, adminDeleteOpen, deletingAdmin]);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const updateReservation = async (id, status) => {
    setError("");
    setNotice("");
    try {
      const { data } = await API.put(`/reservations/${id}`, { status });
      setReservations((items) => items.map((item) => item._id === id ? data.reservation : item));
      setNotice(`Reservation marked ${status.toLowerCase()}.`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not update reservation.");
    }
  };

  const markRead = async (id) => {
    setError("");
    try {
      const { data } = await API.patch(`/messages/${id}/read`);
      setMessages((items) => items.map((item) => item._id === id ? data.message : item));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not update message.");
    }
  };

  const editItem = (item) => {
    setEditingId(item._id);
    setItemForm({
      name: item.name || "",
      description: item.description || "",
      price: item.price ?? "",
      category: item.category || "Coffee",
      image: item.image || "",
      isAvailable: item.isAvailable !== false,
      isFeatured: item.isFeatured === true,
    });
    setError("");
    setNotice("");
  };

  const resetItemForm = () => {
    setEditingId("");
    setItemForm(emptyItem);
  };

  const saveItem = async (event) => {
    event.preventDefault();
    setSavingItem(true);
    setError("");
    setNotice("");
    const payload = { ...itemForm, price: Number(itemForm.price) };
    try {
      if (editingId) {
        const { data } = await API.put(`/menu/${editingId}`, payload);
        setMenuItems((items) => items.map((item) => item._id === editingId ? data.item : item));
        setNotice("Menu item updated.");
      } else {
        const { data } = await API.post("/menu", payload);
        setMenuItems((items) => [data.item, ...items]);
        setNotice("Menu item added.");
      }
      resetItemForm();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save menu item.");
    } finally {
      setSavingItem(false);
    }
  };

  const deleteItem = async () => {
    if (!itemToDelete) return;
    setDeletingItem(true);
    setError("");
    setNotice("");
    try {
      await API.delete(`/menu/${itemToDelete._id}`);
      setMenuItems((items) => items.filter((menuItem) => menuItem._id !== itemToDelete._id));
      if (editingId === itemToDelete._id) resetItemForm();
      setItemToDelete(null);
      setNotice("Menu item removed.");
    } catch (requestError) {
      setItemToDelete(null);
      setError(requestError.response?.data?.message || "Could not remove menu item.");
    } finally {
      setDeletingItem(false);
    }
  };

  const deleteAdmin = async (event) => {
    event.preventDefault();
    setDeletingAdmin(true);
    setAdminDeleteError("");

    try {
      await API.delete("/auth/admin", { data: { password: adminDeletePassword } });
      logout();
      navigate("/admin/setup", { replace: true });
    } catch (requestError) {
      setAdminDeleteError(requestError.response?.data?.message || "Could not delete the admin account.");
    } finally {
      setDeletingAdmin(false);
    }
  };

  const pendingReservations = reservations.filter((item) => item.status === "Pending").length;
  const unreadMessages = messages.filter((item) => !item.isRead).length;

  return (
    <main className="admin-layout">
      <aside className="admin-sidebar">
        <a className="logo admin-sidebar-logo" href="/"><span className="logo-mark"><Coffee size={21} /></span><span>Cozy Cup<small>STAFF STUDIO</small></span></a>
        <p className="sidebar-label">WORKSPACE</p>
        <nav className="admin-nav" aria-label="Admin dashboard">
          <button className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}><span><Coffee size={17} /></span>Overview</button>
          <button className={activeTab === "reservations" ? "active" : ""} onClick={() => setActiveTab("reservations")}><span><Users size={17} /></span>Reservations{pendingReservations > 0 && <b>{pendingReservations}</b>}</button>
          <button className={activeTab === "menu" ? "active" : ""} onClick={() => setActiveTab("menu")}><span><UtensilsCrossed size={17} /></span>Menu</button>
          <button className={activeTab === "messages" ? "active" : ""} onClick={() => setActiveTab("messages")}><span><Inbox size={17} /></span>Messages{unreadMessages > 0 && <b>{unreadMessages}</b>}</button>
          <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}><span><UserRound size={17} /></span>Profile</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="admin-user"><span className="admin-avatar">{admin?.name?.slice(0, 1).toUpperCase() || "C"}</span><div><strong>{admin?.name || "Cozy Cup Admin"}</strong><small>Administrator</small></div></div>
          <button className="logout-button" onClick={handleLogout}><LogOut size={17} />Sign out</button>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div><span className="eyebrow">COZY CUP · STAFF STUDIO</span><p>Good things start with a warm welcome.</p></div>
          <button className="icon-button" onClick={loadData} aria-label="Refresh dashboard" disabled={loading}><RefreshCw size={17} className={loading ? "spin" : ""} /></button>
        </header>

        <div className="admin-content">
          {(error || notice) && <div className={`admin-alert${error ? " is-error" : ""}`} role={error ? "alert" : "status"}>{error ? <CircleAlert size={18} /> : <Check size={18} />}{error || notice}<button onClick={() => { setError(""); setNotice(""); }} aria-label="Dismiss notification"><X size={16} /></button></div>}
          {loading && <div className="admin-loading">Setting the table…</div>}

          {!loading && activeTab === "overview" && (
            <>
              <div className="dashboard-welcome"><div><span className="eyebrow">YOUR CAFÉ, AT A GLANCE</span><h1>Welcome in, {admin?.name?.split(" ")[0] || "friend"}.</h1><p>Here’s what’s happening at Cozy Cup today.</p></div><div className="welcome-illustration"><Coffee size={42} /></div></div>
              <section className="dashboard-stats">
                <article className="stat-card"><span className="stat-icon"><Users size={19} /></span><p>Reservations</p><strong>{reservations.length}</strong><small>{pendingReservations} waiting for confirmation</small></article>
                <article className="stat-card"><span className="stat-icon"><MessageSquareText size={19} /></span><p>Guest messages</p><strong>{messages.length}</strong><small>{unreadMessages} unread {unreadMessages === 1 ? "message" : "messages"}</small></article>
                <article className="stat-card"><span className="stat-icon"><UtensilsCrossed size={19} /></span><p>Menu favourites</p><strong>{menuItems.filter((item) => item.isFeatured).length}</strong><small>{menuItems.filter((item) => item.isAvailable).length} items available</small></article>
              </section>
              <section className="dashboard-section">
                <div className="dashboard-section-heading"><div><h2>Recent reservations</h2><p>Your guests’ upcoming plans.</p></div><button className="text-link" onClick={() => setActiveTab("reservations")}>View all <span>→</span></button></div>
                <ReservationTable reservations={reservations.slice(0, 5)} onStatusChange={updateReservation} />
              </section>
              <section className="dashboard-section">
                <div className="dashboard-section-heading"><div><h2>Latest messages</h2><p>A little hello from your guests.</p></div><button className="text-link" onClick={() => setActiveTab("messages")}>View all <span>→</span></button></div>
                <MessageList messages={messages.slice(0, 3)} onMarkRead={markRead} />
              </section>
            </>
          )}

          {!loading && activeTab === "reservations" && (
            <section className="dashboard-section page-admin-section">
              <div className="dashboard-section-heading"><div><span className="eyebrow">YOUR GUESTS</span><h1>Reservations</h1><p>Manage upcoming visits and confirm your guests’ tables.</p></div></div>
              <ReservationTable reservations={reservations} onStatusChange={updateReservation} />
            </section>
          )}

          {!loading && activeTab === "messages" && (
            <section className="dashboard-section page-admin-section">
              <div className="dashboard-section-heading"><div><span className="eyebrow">INBOX</span><h1>Guest messages</h1><p>Notes, questions, and kind words from the Cozy Cup community.</p></div></div>
              <MessageList messages={messages} onMarkRead={markRead} />
            </section>
          )}

          {!loading && activeTab === "profile" && (
            <section className="dashboard-section page-admin-section profile-section">
              <div className="dashboard-section-heading">
                <div><span className="eyebrow">ACCOUNT SETTINGS</span><h1>Admin profile</h1><p>Manage your Cozy Cup administrator account.</p></div>
              </div>
              <article className="profile-card">
                <div className="profile-card-heading">
                  <span className="profile-avatar">{admin?.name?.slice(0, 1).toUpperCase() || "C"}</span>
                  <div><span className="eyebrow">ADMINISTRATOR</span><h2>{admin?.name}</h2><p>{admin?.email}</p></div>
                </div>
                <div className="profile-account-info">
                  <div><span>Account name</span><strong>{admin?.name}</strong></div>
                  <div><span>Email address</span><strong>{admin?.email}</strong></div>
                  <div><span>Access level</span><strong>Administrator</strong></div>
                </div>
              </article>
              <article className="danger-zone">
                <div className="danger-zone-icon"><ShieldAlert size={20} /></div>
                <div className="danger-zone-content">
                  <h2>Delete admin account</h2>
                  <p>This permanently removes your administrator account and signs you out. Afterward, someone with the setup key can create a new admin account. Your café menu, reservations, and messages will not be deleted.</p>
                  <button
                    className="btn btn-danger"
                    type="button"
                    onClick={() => {
                      setAdminDeletePassword("");
                      setAdminDeleteError("");
                      setAdminDeleteOpen(true);
                    }}
                  >
                    <Trash2 size={16} /> Delete admin account
                  </button>
                </div>
              </article>
            </section>
          )}

          {!loading && activeTab === "menu" && (
            <section className="dashboard-section page-admin-section">
              <div className="dashboard-section-heading"><div><span className="eyebrow">FRESH FROM THE COUNTER</span><h1>Menu</h1><p>Keep your menu up to date and ready to delight.</p></div><button className="btn" onClick={() => { resetItemForm(); setError(""); setNotice(""); document.getElementById("menu-editor")?.scrollIntoView({ behavior: "smooth" }); }}><Plus size={17} /> Add an item</button></div>
              <div className="table-wrapper admin-table-wrapper"><table><thead><tr><th>Item</th><th>Category</th><th>Price</th><th>Availability</th><th>Featured</th><th>Actions</th></tr></thead><tbody>
                {menuItems.map((item) => <tr key={item._id}><td><div className="admin-menu-name"><img src={item.image} alt="" /><strong>{item.name}</strong></div></td><td>{item.category}</td><td>Rs. {Number(item.price).toLocaleString("en-NP")}</td><td><span className={`status-pill ${item.isAvailable ? "confirmed" : "cancelled"}`}>{item.isAvailable ? "Available" : "Unavailable"}</span></td><td>{item.isFeatured ? "Yes" : "—"}</td><td><div className="row-actions"><button onClick={() => { editItem(item); document.getElementById("menu-editor")?.scrollIntoView({ behavior: "smooth" }); }}>Edit</button><button className="danger-link" onClick={() => setItemToDelete(item)}>Remove</button></div></td></tr>)}
                {!menuItems.length && <tr><td colSpan="6"><EmptyState text="No menu items yet. Add the first one below." /></td></tr>}
              </tbody></table></div>
              <form id="menu-editor" className="form-card menu-editor" onSubmit={saveItem}>
                <div className="form-intro"><h2>{editingId ? "Edit menu item" : "Add a menu item"}</h2><p>Keep it delicious and make sure the details are right.</p></div>
                <div className="form-grid">
                  <label>Item name<input value={itemForm.name} onChange={(event) => setItemForm({ ...itemForm, name: event.target.value })} required /></label>
                  <label>Category<select value={itemForm.category} onChange={(event) => setItemForm({ ...itemForm, category: event.target.value })}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
                  <label>Price (Rs.)<input type="number" min="0" step="0.01" value={itemForm.price} onChange={(event) => setItemForm({ ...itemForm, price: event.target.value })} required /></label>
                  <label>Image URL<input type="url" placeholder="https://…" value={itemForm.image} onChange={(event) => setItemForm({ ...itemForm, image: event.target.value })} required /></label>
                  <label className="form-full">Description<textarea value={itemForm.description} onChange={(event) => setItemForm({ ...itemForm, description: event.target.value })} required /></label>
                  <label className="checkbox-label"><input type="checkbox" checked={itemForm.isAvailable} onChange={(event) => setItemForm({ ...itemForm, isAvailable: event.target.checked })} /> Available to order</label>
                  <label className="checkbox-label"><input type="checkbox" checked={itemForm.isFeatured} onChange={(event) => setItemForm({ ...itemForm, isFeatured: event.target.checked })} /> Feature on the homepage</label>
                </div>
                <div className="editor-actions"><button className="btn" disabled={savingItem}>{savingItem ? "Saving…" : editingId ? "Save changes" : "Add to menu"}</button>{editingId && <button className="btn btn-outline" type="button" onClick={resetItemForm}>Cancel edit</button>}</div>
              </form>
            </section>
          )}
        </div>
      </section>
      {itemToDelete && (
        <div
          className="confirm-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deletingItem) setItemToDelete(null);
          }}
        >
          <section
            className="confirm-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-item-title"
            aria-describedby="delete-item-description"
          >
            <div className="confirm-icon"><Trash2 size={22} /></div>
            <button
              className="confirm-close"
              type="button"
              aria-label="Close confirmation"
              onClick={() => setItemToDelete(null)}
              disabled={deletingItem}
            >
              <X size={18} />
            </button>
            <span className="eyebrow">REMOVE MENU ITEM</span>
            <h2 id="delete-item-title">Remove “{itemToDelete.name}”?</h2>
            <p id="delete-item-description">
              This item will be removed from your café menu. This action can’t be undone.
            </p>
            <div className="confirm-actions">
              <button
                className="btn btn-outline"
                type="button"
                onClick={() => setItemToDelete(null)}
                disabled={deletingItem}
                autoFocus
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                type="button"
                onClick={deleteItem}
                disabled={deletingItem}
              >
                <Trash2 size={16} />
                {deletingItem ? "Removing…" : "Delete item"}
              </button>
            </div>
          </section>
        </div>
      )}
      {adminDeleteOpen && (
        <div
          className="confirm-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deletingAdmin) setAdminDeleteOpen(false);
          }}
        >
          <form
            className="confirm-dialog admin-delete-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-admin-title"
            aria-describedby="delete-admin-description"
            onSubmit={deleteAdmin}
          >
            <div className="confirm-icon"><ShieldAlert size={22} /></div>
            <button
              className="confirm-close"
              type="button"
              aria-label="Close confirmation"
              onClick={() => setAdminDeleteOpen(false)}
              disabled={deletingAdmin}
            >
              <X size={18} />
            </button>
            <span className="eyebrow">PERMANENT ACCOUNT ACTION</span>
            <h2 id="delete-admin-title">Delete your admin account?</h2>
            <p id="delete-admin-description">
              You’ll be signed out immediately. To create another admin, the next person must use the setup key.
            </p>
            <label className="confirm-password">
              Confirm your current password
              <input
                type="password"
                autoComplete="current-password"
                value={adminDeletePassword}
                onChange={(event) => setAdminDeletePassword(event.target.value)}
                required
                autoFocus
              />
            </label>
            {adminDeleteError && <p className="confirm-error" role="alert">{adminDeleteError}</p>}
            <div className="confirm-actions">
              <button
                className="btn btn-outline"
                type="button"
                onClick={() => setAdminDeleteOpen(false)}
                disabled={deletingAdmin}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                type="submit"
                disabled={deletingAdmin || !adminDeletePassword}
              >
                <KeyRound size={16} />
                {deletingAdmin ? "Deleting account…" : "Confirm deletion"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

function ReservationTable({ reservations, onStatusChange }) {
  if (!reservations.length) return <EmptyState text="No reservations yet. They’ll show up here when a guest books." />;
  return (
    <div className="table-wrapper admin-table-wrapper"><table><thead><tr><th>Guest</th><th>Date & time</th><th>Guests</th><th>Contact</th><th>Status</th><th>Update</th></tr></thead><tbody>
      {reservations.map((item) => <tr key={item._id}>
        <td><strong>{item.customerName}</strong>{item.message && <small className="table-subtext">{item.message}</small>}</td>
        <td>{formatDate(item.date)}<small className="table-subtext">{item.time}</small></td>
        <td>{item.guests}</td>
        <td><a href={`tel:${item.phone}`}>{item.phone}</a><small className="table-subtext">{item.email}</small></td>
        <td><span className={`status-pill ${item.status?.toLowerCase()}`}>{item.status}</span></td>
        <td><select className="status-select" aria-label={`Update status for ${item.customerName}`} value={item.status} onChange={(event) => onStatusChange(item._id, event.target.value)}><option>Pending</option><option>Confirmed</option><option>Cancelled</option></select></td>
      </tr>)}
    </tbody></table></div>
  );
}

function MessageList({ messages, onMarkRead }) {
  if (!messages.length) return <EmptyState text="Your inbox is quiet for now. New guest messages will appear here." />;
  return <div className="message-list">{messages.map((item) => <article className={`message-card${item.isRead ? "" : " unread"}`} key={item._id}>
    <div className="message-card-heading"><div><div className="message-title-row"><h3>{item.subject}</h3>{!item.isRead && <span className="unread-dot">New</span>}</div><p>{item.name} · <a href={`mailto:${item.email}`}>{item.email}</a></p></div><time>{formatDate(item.createdAt)}</time></div>
    <p className="message-body">{item.message}</p>
    {!item.isRead && <button className="mark-read-button" onClick={() => onMarkRead(item._id)}><Check size={15} /> Mark as read</button>}
  </article>)}</div>;
}

function EmptyState({ text }) {
  return <div className="empty-state"><span><Inbox size={21} /></span>{text}</div>;
}

export default Dashboard;
