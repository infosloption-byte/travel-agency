// Keep the journal seed and the one-time browser migration in sync.
export const fourthJournalNote={id:"atlas-note-hill-country",title:"A journey into the highlands",body:"Take time for Ella's viewpoints, tea-covered hills and railway scenery. Leave room for changing weather and check train schedules before you set off.",photo:"ella"};
export function mergeJournalUpdate(posts){return posts.some(p=>p.id===fourthJournalNote.id||p.title===fourthJournalNote.title)?posts:[...posts,{...fourthJournalNote}];}
export const homepageNotes=posts=>posts.slice(0,4);
