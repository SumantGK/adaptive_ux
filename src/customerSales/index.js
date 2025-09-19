// src/components/SalesDashboard.js
import TuneIcon from "@mui/icons-material/Tune";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import HistoryIcon from "@mui/icons-material/History";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
  Alert,
  useTheme as useMuiTheme,
} from "@mui/material";
import { useState, useEffect } from "react";
import ThemeToggle from "../theme/themeToggle";
import { useAppTheme } from "../theme/themeContext";
import useShortcutManager from "../userBehaviourAlgorithm/useShortcutManager";

const initialCustomers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", sales: 1200, product: "Laptop" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", sales: 850, product: "Smartphone" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", sales: 4200, product: "Headphones" },
  { id: 4, name: "Diana Prince", email: "diana@example.com", sales: 3000, product: "Monitor" },
  { id: 5, name: "Ethan Hunt", email: "ethan@example.com", sales: 1500, product: "Laptop" },
  { id: 6, name: "Fiona Glenanne", email: "fiona@example.com", sales: 2200, product: "Smartphone" },
  { id: 7, name: "George Miller", email: "george@example.com", sales: 500, product: "Headphones" },
  { id: 8, name: "Hannah Baker", email: "hannah@example.com", sales: 2750, product: "Monitor" },
  { id: 9, name: "Ian Wright", email: "ian@example.com", sales: 3900, product: "Laptop" },
  { id: 10, name: "Jasmine Lee", email: "jasmine@example.com", sales: 1200, product: "Smartphone" },
];

const productOptions = ["All", "Laptop", "Smartphone", "Headphones", "Monitor"];

function SalesDashboard() {
  const [customers, setCustomers] = useState([]);
  const [filters, setFilters] = useState([]);
  const [openFilter, setOpenFilter] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [openActions, setOpenActions] = useState(false);
  const [userActions, setUserActions] = useState([]);
  const [tempFilters, setTempFilters] = useState({ search: "", product: "", minPrice: "", maxPrice: "" });
  const [formData, setFormData] = useState({ id: null, name: "", email: "", sales: "", product: "" });

  const { toggleTheme, osTheme } = useAppTheme();
  const muiTheme = useMuiTheme();

  // Adaptive Shortcut Manager
  const {
    customShortcuts,
    prompt,
    acceptShortcut,
    dismissPrompt,
    recordManualTrigger,
  } = useShortcutManager(
    [
      { id: "Filter", defaultShortcut: "ctrl+f", handler: () => setOpenFilter(true) },
      { id: "AddSale", defaultShortcut: "ctrl+q", handler: () => handleAddNew() },
      { id: "ShowActions", defaultShortcut: "ctrl+shift+h", handler: () => handleShowActions() },
    ],
    "SalesDashboard"
  );

  /** Load/Save customers from localStorage */
  useEffect(() => {
    const saved = localStorage.getItem("customers");
    if (saved) setCustomers(JSON.parse(saved));
    else {
      setCustomers(initialCustomers);
      localStorage.setItem("customers", JSON.stringify(initialCustomers));
    }
  }, []);

  useEffect(() => {
    if (customers.length) localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  /** Filters */
  const applyFilters = () => {
    const newFilters = [];
    if (tempFilters.search) newFilters.push({ type: "search", value: tempFilters.search });
    if (tempFilters.product && tempFilters.product !== "All")
      newFilters.push({ type: "product", value: tempFilters.product });
    if (tempFilters.minPrice || tempFilters.maxPrice)
      newFilters.push({ type: "price", value: `${tempFilters.minPrice || 0} - ${tempFilters.maxPrice || "∞"}` });
    setFilters(newFilters);
    setOpenFilter(false);
  };

  const removeFilter = (type) => setFilters(filters.filter((f) => f.type !== type));

  const filteredCustomers = customers.filter((c) => {
    let valid = true;
    const searchFilter = filters.find((f) => f.type === "search");
    if (searchFilter && !c.name.toLowerCase().includes(searchFilter.value.toLowerCase())) valid = false;
    const productFilter = filters.find((f) => f.type === "product");
    if (productFilter && c.product !== productFilter.value) valid = false;
    const priceFilter = filters.find((f) => f.type === "price");
    if (priceFilter) {
      const [min, max] = priceFilter.value.split(" - ").map((v) => (v === "∞" ? Infinity : Number(v)));
      if (c.sales < min || c.sales > max) valid = false;
    }
    return valid;
  });

  /** Form Handlers */
  const handleAddNew = () => setFormData({ id: null, name: "", email: "", sales: "", product: "" }) || setOpenForm(true);
  const handleEdit = (customer) => setFormData(customer) || setOpenForm(true);
  const saveForm = () => {
    if (formData.id) setCustomers(customers.map((c) => (c.id === formData.id ? formData : c)));
    else {
      const newId = customers.length ? Math.max(...customers.map((c) => c.id)) + 1 : 1;
      setCustomers([...customers, { ...formData, id: newId }]);
    }
    setOpenForm(false);
  };

  /** Actions Log */
  const handleShowActions = () => {
    const logs = JSON.parse(localStorage.getItem("userActions_SalesDashboard") || "[]");
    setUserActions(logs.reverse());
    setOpenActions(true);
  };

  const getPromptBackground = () => {
    if (osTheme === "mac") return muiTheme.palette.mode === "dark" ? "rgba(28,28,30,0.88)" : "rgba(245,245,247,0.9)";
    return muiTheme.palette.mode === "dark" ? "#333" : "#212121";
  };

  const getShortcutLabel = (actionId, defaultCombo) => customShortcuts[actionId] || defaultCombo;

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 900, margin: "auto", mt: 5, p: 2 }}>
      <ThemeToggle pageTitle="Customer Sales Data" />

      {/* Top Controls */}
      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
        <Tooltip title={`Filter (${getShortcutLabel("Filter", "Ctrl+F")})`}>
          <IconButton onClick={() => { recordManualTrigger("Filter"); setOpenFilter(true); }}>
            <TuneIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title={`Add New Sale (${getShortcutLabel("AddSale", "Ctrl+Q")})`}>
          <IconButton onClick={() => { recordManualTrigger("AddSale"); handleAddNew(); }}>
            <AddIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title={`Show Actions (${getShortcutLabel("ShowActions", "Ctrl+Shift+H")})`}>
          <IconButton onClick={() => { recordManualTrigger("ShowActions"); handleShowActions(); }}>
            <HistoryIcon />
          </IconButton>
        </Tooltip>
        {filters.map((f) => (
          <Chip key={f.type} label={`${f.type}: ${f.value}`} onDelete={() => removeFilter(f.type)} />
        ))}
      </Box>

      {/* Customers Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>ID</b></TableCell>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Email</b></TableCell>
            <TableCell><b>Product</b></TableCell>
            <TableCell align="right"><b>Sales ($)</b></TableCell>
            <TableCell><b>Actions</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredCustomers.map((c) => (
            <TableRow key={c.id}>
              <TableCell>{c.id}</TableCell>
              <TableCell>{c.name}</TableCell>
              <TableCell>{c.email}</TableCell>
              <TableCell>{c.product}</TableCell>
              <TableCell align="right">{c.sales.toLocaleString()}</TableCell>
              <TableCell>
                <IconButton onClick={() => handleEdit(c)}>
                  <EditIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Filter Dialog */}
      <Dialog open={openFilter} onClose={() => setOpenFilter(false)}>
        <DialogTitle>Filter Customers</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField label="Search" value={tempFilters.search} autoFocus
            onChange={(e) => setTempFilters({ ...tempFilters, search: e.target.value })} />
          <TextField select label="Product" value={tempFilters.product}
            onChange={(e) => setTempFilters({ ...tempFilters, product: e.target.value })}>
            {productOptions.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
          </TextField>
          <TextField label="Min Price" type="number" value={tempFilters.minPrice}
            onChange={(e) => setTempFilters({ ...tempFilters, minPrice: e.target.value })} />
          <TextField label="Max Price" type="number" value={tempFilters.maxPrice}
            onChange={(e) => setTempFilters({ ...tempFilters, maxPrice: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenFilter(false)}>Cancel</Button>
          <Button variant="contained" onClick={applyFilters}>Apply</Button>
        </DialogActions>
      </Dialog>

      {/* Add/Edit Form Dialog */}
      <Dialog open={openForm} onClose={() => setOpenForm(false)}>
        <DialogTitle>{formData.id ? "Edit Sale" : "Add New Sale"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField label="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <TextField label="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          <TextField select label="Product" value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}>
            {productOptions.filter((p) => p !== "All").map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
          </TextField>
          <TextField label="Sales ($)" type="number" value={formData.sales}
            onChange={(e) => setFormData({ ...formData, sales: Number(e.target.value) })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenForm(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveForm}>{formData.id ? "Save Changes" : "Add Sale"}</Button>
        </DialogActions>
      </Dialog>

      {/* Adaptive Shortcut Prompt */}
      {prompt && (
        <Dialog open onClose={dismissPrompt} maxWidth="xs">
          <DialogTitle>Shortcut Suggestion</DialogTitle>
          <DialogContent>
            <Typography>
              You often press <b>{prompt.combo}</b> before <b>{prompt.actionId}</b>. Use it as shortcut?
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => acceptShortcut(prompt.actionId, prompt.combo)}>Yes</Button>
            <Button onClick={dismissPrompt}>No</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Actions Dialog */}
      <Dialog open={openActions} onClose={() => setOpenActions(false)} maxWidth="md" fullWidth>
        <DialogTitle>User Actions Log</DialogTitle>
        <DialogContent dividers>
          {userActions.length === 0 ? <Typography>No actions recorded yet.</Typography> :
            <List>
              {userActions.map((action, index) => (
                <ListItem key={index} divider>
                  <ListItemText
                    primary={`${action.type} — ${JSON.stringify(action.details)}`}
                    secondary={new Date(action.timestamp).toLocaleString()}
                  />
                </ListItem>
              ))}
            </List>}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenActions(false)}>Close</Button>
          <Button color="error" onClick={() => { localStorage.removeItem("userActions_SalesDashboard"); setUserActions([]); }}>Clear</Button>
        </DialogActions>
      </Dialog>
    </TableContainer>
  );
}

export default SalesDashboard;
