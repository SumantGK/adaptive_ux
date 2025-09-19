// TaskItem.js
import { useState } from 'react';
import {
  Box,
  Checkbox,
  IconButton,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import dayjs from 'dayjs';

export default function TaskItem({
  task,
  toggleDone,
  removeTask,
  toggleImportant,
  editTask,
  postponeTask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);

  const handleSave = () => {
    editTask(task.id, text);
    setIsEditing(false);
  };

  const handlePostpone = () => {
    const newDate = dayjs(task.date).add(1, 'day').format('YYYY-MM-DD');
    postponeTask(task.id, newDate);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        p: 1,
        borderBottom: '1px solid #ddd',
      }}
    >
      <Checkbox checked={task.done} onChange={() => toggleDone(task.id)} />

      {isEditing ? (
        <TextField
          value={text}
          onChange={(e) => setText(e.target.value)}
          size="small"
          fullWidth
        />
      ) : (
        <Typography
          sx={{
            textDecoration: task.done ? 'line-through' : 'none',
            flexGrow: 1,
          }}
        >
          {task.text}{' '}
          <Typography component="span" variant="caption" color="text.secondary">
            ({task.category}) – {dayjs(task.date).format('DD MMM YYYY')}
          </Typography>
        </Typography>
      )}

      {isEditing ? (
        <Tooltip title="Save">
          <IconButton onClick={handleSave}>
            <SaveIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Edit">
          <IconButton onClick={() => setIsEditing(true)}>
            <EditIcon />
          </IconButton>
        </Tooltip>
      )}

      <Tooltip title="Mark Important">
        <IconButton onClick={() => toggleImportant(task.id)}>
          {task.important ? <StarIcon color="warning" /> : <StarBorderIcon />}
        </IconButton>
      </Tooltip>

      <Tooltip title="Postpone (next day)">
        <IconButton onClick={handlePostpone}>
          <CalendarTodayIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Delete">
        <IconButton onClick={() => removeTask(task.id)}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
