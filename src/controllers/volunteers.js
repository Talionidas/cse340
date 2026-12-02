import {
    addVolunteer,
    removeVolunteer
} from '../models/volunteers.js';

import { getProjectDetails } from '../models/projects.js';

const processAddVolunteer = async (req, res, next) => {
    try {
        const projectId = req.params.projectId;
        const userId = req.session.user.user_id;

        if (!/^[1-9]\d*$/.test(projectId)) {
            const error = new Error('Invalid Project ID');
            error.status = 404;
            return next(error);
        }

        const project = await getProjectDetails(projectId);

        if (!project) {
            const error = new Error('Project Not Found');
            error.status = 404;
            return next(error);
        }

        const added = await addVolunteer(userId, projectId);

        if (added) {
            req.flash('success', 'You have successfully volunteered for this project!');
        } else {
            req.flash('info', 'You are already volunteering for this project.');
        }

        res.redirect(`/project/${projectId}`);
    } catch (error) {
        next(error);
    }
};

const processRemoveVolunteer = async (req, res, next) => {
    try {
        const projectId = req.params.projectId;
        const userId = req.session.user.user_id;

        if (!/^[1-9]\d*$/.test(projectId)) {
            const error = new Error('Invalid Project ID');
            error.status = 404;
            return next(error);
        }

        const removed = await removeVolunteer(userId, projectId);

        if (removed) {
            req.flash('success', 'You have been removed as a volunteer for this project.');
        } else {
            req.flash('info', 'You are not currently volunteering for this project.');
        }

        if (req.body.returnTo === 'dashboard') {
            return res.redirect('/dashboard');
        }

        res.redirect(`/project/${projectId}`);
    } catch (error) {
        next(error);
    }
};

export {
    processAddVolunteer,
    processRemoveVolunteer
};