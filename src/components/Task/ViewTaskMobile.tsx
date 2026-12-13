import {
  ViewTaskMobileAppBarSurfaceStyle1,
  ViewTaskMobileToolbarSizeStyle2,
  ViewTaskMobileIconButtonSurfaceStyle3,
  ViewTaskMobileArrowBackIosNewRoundedTextStyle4,
  ViewTaskMobileBoxSizeStyle5,
  ViewTaskMobileTypographySizeStyle6,
  ViewTaskMobileTypographyTextStyle7,
  ViewTaskMobileBoxSizeStyle8,
  ViewTaskMobileChipTextStyle13,
  ViewTaskMobileChipTextStyle14,
  ViewTaskMobileChipTextStyle37,
  ViewTaskMobilePage,
  ViewTaskMobileContent,
  ViewTaskMobileHero,
  ViewTaskMobileEyebrow,
  ViewTaskMobileHeroBadges,
  ViewTaskMobileHeroTitle,
  ViewTaskMobileDateGrid,
  ViewTaskMobileDateTile,
  ViewTaskMobileDateIcon,
  ViewTaskMobileDateCopy,
  ViewTaskMobileDateLabel,
  ViewTaskMobileDateValue,
  ViewTaskMobileSection,
  ViewTaskMobileSectionHeader,
  ViewTaskMobileSectionTitle,
  ViewTaskMobileDescription,
  ViewTaskMobileAttachmentRail,
  ViewTaskMobileAttachmentCard,
  ViewTaskMobileAttachmentPreview,
  ViewTaskMobileAttachmentIcon,
  ViewTaskMobileAttachmentInfo,
  ViewTaskMobileAttachmentName,
  ViewTaskMobileAttachmentMeta,
  ViewTaskMobileSubtaskList,
  ViewTaskMobileSubtaskHeader,
  ViewTaskMobileSubtaskHeaderTop,
  ViewTaskMobileSubtaskProgressLabel,
  ViewTaskMobileSubtaskProgress,
  ViewTaskMobileSubtaskRow,
  ViewTaskMobileSubtaskNumber,
  ViewTaskMobileSubtaskDetails,
  ViewTaskMobileSubtaskTitle,
  ViewTaskMobileEmptySubtasks,
} from "../Styles/Task/ViewTaskMobile/ViewTaskMobile.styles";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"
import { Box, Typography, IconButton, AppBar, Toolbar, Chip, LinearProgress } from "@mui/material";
import { ArrowBackIosNewRounded } from "@mui/icons-material";
import { getTask } from "../../api/task/task";
import { prioritiesIcons, subTaskStatusIcons, statusIcons } from "../Todo/DesktopTodo";
import { removeTask } from "../../api/task/task";
import type { UTask } from "../../typescript/interface";
import toast from "react-hot-toast";

//icons
import dayjs from "dayjs";
import DeleteItems from "../Todo/DeleteItems";

// COMPONENTS
import { MobileAppBar } from "../MobileAppBar";
import { ArrowUpRight, CalendarClock, CalendarDays, FileText, Image as ImageIcon, Pencil, Trash } from "lucide-react";
import TaskNotFound from "../NotFound/TaskNotFound";
import FetchingTask from "../NotFound/FetchingTask";

const formatAttachmentSize = (size: number) => {
    if (!size) return "File";
    return size < 1024 * 1024
        ? `${Math.max(1, Math.round(size / 1024))} KB`
        : `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

export default function ViewTaskMobile(){
    const { id } = useParams();
    const [fetchingTask, setFetchingTask] = useState(false)
    const navigate = useNavigate();
    const [deleteItem, setDeleteItem] = useState(false)
    const [taskNotFound, setTaskNotFound] = useState(false)
    const [itemDeletionLoading, setItemDeletionLoader] = useState(false)
    const [task, setTask] = useState<UTask>({
        completed_date: null,
        created_at: "",
        description: "",
        due_date: "",
        id: 0,
        priority: "",
        status: "",
        title: "",
        attachmentId: [],
        user_id: 0,
        attachments: [],
        subtask: []
    })
    
    const fetch = async () => {
        setFetchingTask(true)
        setTaskNotFound(false)
        try{
            const taskId = id as string;
            const result = await getTask(taskId);
            if(result.status === 401){
                toast.error("Session expired, please login again.");
                navigate("/login")
            }
            if(result.length < 1){
                setTask(task)
                setFetchingTask(false)
            }
            setTask(result);
            setFetchingTask(false)
        }catch(error: unknown){
            setFetchingTask(false)
            setTaskNotFound(true)
        }
    }

    useEffect(() => {
        let done = true;
        done && fetch();
        return () => {
            done = false;
        }
    }, [])


    const priority = prioritiesIcons[task?.priority as keyof typeof prioritiesIcons];
    const status = statusIcons[task?.status as keyof typeof statusIcons]
    const completedSubtasks = task.subtask.filter((subTask) => subTask.status === "done").length;
    const subtaskProgress = task.subtask.length
        ? (completedSubtasks / task.subtask.length) * 100
        : 0;

    const handleDeleteItem = async (ids: string[] | []) => {
        setItemDeletionLoader(true)
        const result = await removeTask(ids);
        if(result?.status === 200){
            setItemDeletionLoader(false)
            setDeleteItem(false)
            navigate("/");
        }else{
            setItemDeletionLoader(false)
            toast.error(result?.msg)
        }
    }

    return (
        <>
            <AppBar
                position="fixed"
                color="inherit"
                elevation={0}
                sx={ViewTaskMobileAppBarSurfaceStyle1}
                >
                <Toolbar sx={ViewTaskMobileToolbarSizeStyle2}>
                    <IconButton
                    aria-label="Back to tasks"
                    onClick={() => navigate("/")}
                    sx={ViewTaskMobileIconButtonSurfaceStyle3}
                    >
                    <ArrowBackIosNewRounded sx={ViewTaskMobileArrowBackIosNewRoundedTextStyle4} />
                    </IconButton>

                    <Box sx={ViewTaskMobileBoxSizeStyle5}>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={ViewTaskMobileTypographySizeStyle6}
                    >
                        TASKS / DETAILS
                    </Typography>

                    <Typography
                        variant="subtitle1"
                        sx={ViewTaskMobileTypographyTextStyle7}
                    >
                        Task details
                    </Typography>
                    </Box>
                </Toolbar>
                </AppBar>

            {fetchingTask ? (
                <Box
                    sx={ViewTaskMobileBoxSizeStyle8}
                >
                    <FetchingTask />
                </Box>
            ) : taskNotFound ? (
                <TaskNotFound/>
            ) : (
            <>
                <DeleteItems
                loading={itemDeletionLoading}
                close={() => setDeleteItem(false)}
                proceed={handleDeleteItem}
                open={deleteItem}
                ids={[task.id.toString()]}
                />

                <Box
                    component="main"
                    sx={ViewTaskMobilePage}
                >
                    <Box sx={ViewTaskMobileContent}>
                        <Box sx={ViewTaskMobileHero}>
                            <Typography variant="overline" sx={ViewTaskMobileEyebrow}>
                                TASK OVERVIEW
                            </Typography>
                            <Box sx={ViewTaskMobileHeroBadges}>
                                {priority && (
                                    <Chip
                                        size="small"
                                        icon={priority.icon}
                                        label={priority.label}
                                        sx={ViewTaskMobileChipTextStyle13({ priority: priority })}
                                    />
                                )}
                                {status && (
                                    <Chip
                                        size="small"
                                        icon={status.icon}
                                        label={status.label}
                                        sx={ViewTaskMobileChipTextStyle14({ status: status })}
                                    />
                                )}
                            </Box>

                            <Typography
                                variant="h4"
                                sx={ViewTaskMobileHeroTitle}
                            >
                                {task.title}
                            </Typography>

                            <Box sx={ViewTaskMobileDateGrid}>
                                {[
                                    {
                                    label: "Created",
                                    value: task.created_at
                                        ? dayjs(task.created_at).format("D MMM YYYY")
                                        : "—",
                                    icon: <CalendarDays size={16} />,
                                    },
                                    {
                                    label: "Due date",
                                    value: task.due_date
                                        ? dayjs(task.due_date).format("D MMM YYYY")
                                        : "Not set",
                                    icon: <CalendarClock size={16} />,
                                    },
                                ].map((date) => (
                                    <Box
                                    key={date.label}
                                    sx={ViewTaskMobileDateTile}
                                    >
                                    <Box sx={ViewTaskMobileDateIcon}>
                                        {date.icon}
                                    </Box>

                                    <Box sx={ViewTaskMobileDateCopy}>
                                        <Typography variant="caption" sx={ViewTaskMobileDateLabel}>
                                        {date.label}
                                        </Typography>
                                        <Typography variant="body2" sx={ViewTaskMobileDateValue}>
                                        {date.value}
                                        </Typography>
                                    </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Box>

                        {task.description && (
                            <Box sx={ViewTaskMobileSection}>
                                <Box sx={ViewTaskMobileSectionHeader}>
                                    <Typography variant="subtitle1" sx={ViewTaskMobileSectionTitle}>
                                        Description
                                    </Typography>
                                </Box>
                                <Typography
                                variant="body2"
                                sx={ViewTaskMobileDescription}
                                >
                                {task.description}
                                </Typography>
                            </Box>
                        )}

                        {task.attachments && task.attachments.length > 0 && (
                            <Box sx={ViewTaskMobileSection}>
                                <Box sx={ViewTaskMobileSectionHeader}>
                                    <Typography variant="subtitle1" sx={ViewTaskMobileSectionTitle}>
                                        Attachments
                                    </Typography>
                                    <Chip size="small" label={task.attachments.length} />
                                </Box>

                                <Box sx={ViewTaskMobileAttachmentRail}>
                                {task.attachments.map((item, key) => {
                                    const isImage = item.type?.startsWith("image/") && item.url;
                                    const content = (
                                        <>
                                            {isImage ? (
                                                <Box component="img" src={item.url} alt="" sx={ViewTaskMobileAttachmentPreview} />
                                            ) : (
                                                <Box sx={ViewTaskMobileAttachmentIcon}>
                                                    {item.type?.startsWith("image/") ? <ImageIcon size={21} /> : <FileText size={21} />}
                                                </Box>
                                            )}
                                            <Box sx={ViewTaskMobileAttachmentInfo}>
                                                <Typography variant="body2" title={item.name} sx={ViewTaskMobileAttachmentName}>
                                                    {item.name}
                                                </Typography>
                                                <Typography variant="caption" sx={ViewTaskMobileAttachmentMeta}>
                                                    {formatAttachmentSize(item.size)}
                                                </Typography>
                                            </Box>
                                            {item.url && <ArrowUpRight size={17} />}
                                        </>
                                    );

                                    return item.url ? (
                                        <Box key={`${item.name}-${key}`} component="a" href={item.url} target="_blank" rel="noreferrer" sx={ViewTaskMobileAttachmentCard}>
                                            {content}
                                        </Box>
                                    ) : (
                                        <Box key={`${item.name}-${key}`} sx={ViewTaskMobileAttachmentCard}>
                                            {content}
                                        </Box>
                                    );
                                })}
                                </Box>
                            </Box>
                        )}

                        <Box sx={ViewTaskMobileSection}>
                            <Box sx={ViewTaskMobileSubtaskHeader}>
                                <Box sx={ViewTaskMobileSubtaskHeaderTop}>
                                    <Typography variant="subtitle1" sx={ViewTaskMobileSectionTitle}>
                                        Subtasks
                                    </Typography>
                                    <Typography variant="caption" sx={ViewTaskMobileSubtaskProgressLabel}>
                                        {completedSubtasks} of {task.subtask.length} done
                                    </Typography>
                                </Box>
                                {task.subtask.length > 0 && (
                                    <LinearProgress
                                        variant="determinate"
                                        value={subtaskProgress}
                                        sx={ViewTaskMobileSubtaskProgress}
                                    />
                                )}
                            </Box>

                            {task.subtask.length > 0 ? (
                                <Box sx={ViewTaskMobileSubtaskList}>
                                {task.subtask.map((subTask, key) => {
                                    const subtaskStatus = subTaskStatusIcons[subTask?.status as keyof typeof subTaskStatusIcons]
                                    return (
                                    <Box
                                        key={`${subTask.title}-${key}`}
                                        sx={ViewTaskMobileSubtaskRow(subTask.status === "done")}
                                    >
                                        <Box sx={ViewTaskMobileSubtaskNumber(subTask.status === "done")}>{String(key + 1).padStart(2, "0")}</Box>
                                        <Box sx={ViewTaskMobileSubtaskDetails}>
                                            <Typography variant="body2" sx={ViewTaskMobileSubtaskTitle}>
                                                {subTask.title}
                                            </Typography>
                                            {subtaskStatus && (
                                                <Chip
                                                    size="small"
                                                    icon={subtaskStatus.icon}
                                                    label={subtaskStatus.label}
                                                    sx={ViewTaskMobileChipTextStyle37({ subtaskStatus: subtaskStatus })}
                                                />
                                            )}
                                        </Box>
                                    </Box>
                                )})}
                                </Box>
                            ) : (
                                <Typography variant="body2" sx={ViewTaskMobileEmptySubtasks}>
                                    No subtasks for this task.
                                </Typography>
                            )}
                        </Box>
                    </Box>
                </Box>

                <MobileAppBar>
                    <IconButton onClick={() => setDeleteItem(true)}>
                        <Trash size={18} />
                    </IconButton>
                    <IconButton color="info" size="small" onClick={() => navigate(`/edit-task/${id}`)}>
                        <Pencil size={18} />
                    </IconButton>
                </MobileAppBar>
            </>
            )}
        </>
    );
}
